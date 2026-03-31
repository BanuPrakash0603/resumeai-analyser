from flask import Flask, jsonify, request
from flask_cors import CORS
import stripe, os, json
from datetime import datetime

app = Flask(__name__)

# CORS — allow your frontend origin
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:3000")
CORS(app, origins=[FRONTEND_URL, "http://localhost:3000"])

stripe.api_key = os.getenv("STRIPE_SECRET_KEY", "")

# ── Plans ──────────────────────────────────────────────────────────────────
PLANS = {
    "pro_monthly":  {"amount": 900,  "name": "Pro Plan — Monthly", "interval": "month"},
    "pro_yearly":   {"amount": 8400, "name": "Pro Plan — Yearly",  "interval": "year"},
    "team_monthly": {"amount": 2900, "name": "Team Plan — Monthly","interval": "month"},
}

# ── Health ─────────────────────────────────────────────────────────────────
@app.route("/health")
def health():
    return jsonify({"status": "ok", "ts": datetime.utcnow().isoformat()})

# ── Stripe checkout ────────────────────────────────────────────────────────
@app.route("/create-checkout-session", methods=["POST"])
def checkout():
    data    = request.get_json() or {}
    plan_id = data.get("plan", "pro_monthly")
    plan    = PLANS.get(plan_id, PLANS["pro_monthly"])
    ref     = data.get("ref_code", "")           # referral tracking

    session = stripe.checkout.Session.create(
        payment_method_types=["card"],
        line_items=[{
            "price_data": {
                "currency": "usd",
                "product_data": {"name": plan["name"]},
                "unit_amount": plan["amount"],
                "recurring": {"interval": plan["interval"]},
            },
            "quantity": 1,
        }],
        mode="subscription",
        allow_promotion_codes=True,
        metadata={"ref_code": ref},
        success_url=f"{FRONTEND_URL}/success?session_id={{CHECKOUT_SESSION_ID}}",
        cancel_url=f"{FRONTEND_URL}/pricing",
    )
    return jsonify({"url": session.url})

# ── Email capture (free — stores to flat file during beta) ─────────────────
LEADS_FILE = os.path.join(os.path.dirname(__file__), "leads.json")

def load_leads():
    if not os.path.exists(LEADS_FILE):
        return []
    try:
        with open(LEADS_FILE) as f:
            return json.load(f)
    except Exception:
        return []

def save_leads(leads):
    with open(LEADS_FILE, "w") as f:
        json.dump(leads, f, indent=2)

@app.route("/capture-email", methods=["POST"])
def capture_email():
    data   = request.get_json() or {}
    email  = data.get("email", "").strip().lower()
    source = data.get("source", "unknown")
    ref    = data.get("ref_code", "")
    if not email or "@" not in email:
        return jsonify({"error": "Invalid email"}), 400
    leads = load_leads()
    # Deduplicate
    if any(l.get("email") == email for l in leads):
        return jsonify({"ok": True, "msg": "Already captured"})
    leads.append({"email": email, "source": source, "ref": ref, "ts": datetime.utcnow().isoformat()})
    save_leads(leads)
    return jsonify({"ok": True})

# ── Referral tracking ──────────────────────────────────────────────────────
@app.route("/referral-click", methods=["POST"])
def referral_click():
    data = request.get_json() or {}
    ref  = data.get("ref_code", "")
    if not ref:
        return jsonify({"error": "No ref_code"}), 400
    refs_file = os.path.join(os.path.dirname(__file__), "referrals.json")
    refs = {}
    if os.path.exists(refs_file):
        try:
            with open(refs_file) as f:
                refs = json.load(f)
        except Exception:
            pass
    refs[ref] = refs.get(ref, 0) + 1
    with open(refs_file, "w") as f:
        json.dump(refs, f, indent=2)
    return jsonify({"ok": True, "clicks": refs[ref]})

# ── Stripe webhook ─────────────────────────────────────────────────────────
@app.route("/webhook", methods=["POST"])
def webhook():
    payload = request.data
    sig     = request.headers.get("Stripe-Signature")
    secret  = os.getenv("STRIPE_WEBHOOK_SECRET", "")
    try:
        event = stripe.Webhook.construct_event(payload, sig, secret)
    except Exception as e:
        return jsonify({"error": str(e)}), 400

    if event["type"] == "checkout.session.completed":
        session  = event["data"]["object"]
        email    = session.get("customer_email", "")
        ref_code = session.get("metadata", {}).get("ref_code", "")
        print(f"[WEBHOOK] New subscription: {email}  ref={ref_code}")
        # TODO: provision user, award referrer free month

    return jsonify({"received": True})

if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    debug = os.getenv("FLASK_ENV") == "development"
    app.run(host="0.0.0.0", port=port, debug=debug)
