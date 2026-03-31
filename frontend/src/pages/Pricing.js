import { useState } from "react";
import "./Pricing.css";

const PLANS = [
  {
    name: "Free",
    price: { monthly: 0, yearly: 0 },
    desc: "Get started with AI-powered resume analysis.",
    features: [
      { text: "5 resume scans per day", included: true },
      { text: "ATS compatibility check", included: true },
      { text: "Basic keyword suggestions", included: true },
      { text: "PDF export", included: true },
      { text: "Unlimited scans", included: false },
      { text: "Advanced AI rewriting", included: false },
      { text: "Role targeting variants", included: false },
      { text: "Priority support", included: false },
    ],
    cta: "Start Free",
    ctaLink: "#",
    highlight: false,
  },
  {
    name: "Pro",
    price: { monthly: 9, yearly: 7 },
    desc: "Everything you need to land your dream role.",
    badge: "MOST POPULAR",
    features: [
      { text: "Unlimited resume scans", included: true },
      { text: "ATS compatibility check", included: true },
      { text: "Advanced keyword intelligence", included: true },
      { text: "AI impact rewriting", included: true },
      { text: "Role targeting variants", included: true },
      { text: "LinkedIn optimization", included: true },
      { text: "Cover letter generator", included: true },
      { text: "Priority support", included: false },
    ],
    cta: "Start 7-Day Free Trial",
    ctaLink: "#checkout",
    highlight: true,
  },
  {
    name: "Team",
    price: { monthly: 29, yearly: 23 },
    desc: "For career coaches and recruiting teams.",
    features: [
      { text: "Everything in Pro", included: true },
      { text: "Up to 10 team members", included: true },
      { text: "Team analytics dashboard", included: true },
      { text: "Bulk candidate scanning", included: true },
      { text: "White-label reports", included: true },
      { text: "API access", included: true },
      { text: "Custom integrations", included: true },
      { text: "Dedicated account manager", included: true },
    ],
    cta: "Contact Sales",
    ctaLink: "#",
    highlight: false,
  },
];

const FAQ = [
  {
    q: "How does the free trial work?",
    a: "Start your Pro trial with no credit card required. You get full Pro access for 7 days. We will remind you before it ends — no surprises.",
  },
  {
    q: "How accurate is the ATS scanner?",
    a: "Our model is trained on 200,000+ job postings and validated against 40+ major ATS platforms including Workday, Greenhouse, and Lever. Users report 3x higher callback rates.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Cancel with one click from your dashboard. No cancellation fees, no hidden charges. If you cancel mid-billing cycle, you keep access until the period ends.",
  },
  {
    q: "What formats does it support?",
    a: "PDF, DOCX, TXT, and plain text paste. We handle virtually any standard resume format.",
  },
  {
    q: "Is my resume data private?",
    a: "Absolutely. Your resume data is encrypted in transit and at rest. We never share or sell your data. You can delete all your data at any time from settings.",
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="pricing-page">
      <nav className="nav">
        <div className="nav-inner">
          <a href="/" className="nav-logo">
            <span className="logo-mark">◈</span>
            <span className="logo-text">ResumeAI</span>
          </a>
          <div className="nav-links">
            <a href="/#features">Features</a>
            <a href="/#reviews">Reviews</a>
          </div>
        </div>
      </nav>

      <section className="pricing-hero">
        <div className="pricing-hero-bg" />
        <div className="ph-content">
          <div className="section-tag visible">PRICING</div>
          <h1 className="pricing-title">
            Invest in Your<br />
            <span className="pt-highlight">Career, Not Job Boards</span>
          </h1>
          <p className="pricing-sub">
            Less than a single coffee per week. More interviews than you can handle.
          </p>
          <div className="billing-toggle">
            <span className={"toggle-label" + (!yearly ? " active" : "")}>Monthly</span>
            <button
              className={"toggle-btn" + (yearly ? " on" : "")}
              onClick={() => setYearly(!yearly)}
              aria-label="Toggle billing"
            >
              <div className="toggle-thumb" />
            </button>
            <span className={"toggle-label" + (yearly ? " active" : "")}>
              Yearly <span className="save-badge">Save 22%</span>
            </span>
          </div>
        </div>
      </section>

      <section className="plans-section">
        <div className="plans-grid">
          {PLANS.map((plan, i) => (
            <div
              key={i}
              className={"plan-card" + (plan.highlight ? " plan-highlight" : "")}
            >
              {plan.badge && <div className="plan-badge">{plan.badge}</div>}
              <div className="plan-header">
                <h2 className="plan-name">{plan.name}</h2>
                <div className="plan-price">
                  <span className="price-currency">$</span>
                  <span className="price-amount">
                    {yearly ? plan.price.yearly : plan.price.monthly}
                  </span>
                  {plan.price.monthly > 0 && (
                    <span className="price-period">/ mo</span>
                  )}
                </div>
                {plan.price.monthly > 0 && yearly && (
                  <p className="price-note">Billed ${(yearly ? plan.price.yearly : plan.price.monthly) * 12}/year</p>
                )}
                <p className="plan-desc">{plan.desc}</p>
              </div>

              <ul className="plan-features">
                {plan.features.map((f, fi) => (
                  <li key={fi} className={"feature-row" + (!f.included ? " excluded" : "")}>
                    <span className="f-check">{f.included ? "✓" : "✕"}</span>
                    <span>{f.text}</span>
                  </li>
                ))}
              </ul>

              <a
                href={plan.ctaLink}
                className={"plan-cta" + (plan.highlight ? " plan-cta-primary" : "")}
              >
                {plan.cta}
                {plan.highlight && <span className="cta-arrow">→</span>}
              </a>
            </div>
          ))}
        </div>
        <p className="plans-guarantee">
          <span className="g-icon">🛡</span>
          7-day money-back guarantee on all paid plans. No questions asked.
        </p>
      </section>

      <section className="compare-section">
        <div className="compare-inner">
          <div className="section-tag visible">COMPARISON</div>
          <h2 className="section-title" style={{ opacity: 1, transform: "none", marginBottom: "2.5rem" }}>
            Why Professionals<br />Choose ResumeAI
          </h2>
          <div className="compare-table">
            <div className="ct-header">
              <div className="ct-feature-col">Feature</div>
              <div className="ct-col">Career Coach<br /><span>~$200/session</span></div>
              <div className="ct-col ct-col-accent">ResumeAI Pro<br /><span>$9/mo</span></div>
              <div className="ct-col">DIY<br /><span>Free</span></div>
            </div>
            {[
              ["ATS Optimization", "✕", "✓", "✕"],
              ["Keyword Intelligence", "Manual", "✓ AI", "✕"],
              ["Instant Feedback", "✕", "✓", "✕"],
              ["Unlimited Rewrites", "✕", "✓", "✓"],
              ["Job-Specific Tailoring", "✓", "✓", "✕"],
              ["Available 24/7", "✕", "✓", "✓"],
            ].map(([feat, coach, ours, diy], i) => (
              <div key={i} className="ct-row">
                <div className="ct-feature-col">{feat}</div>
                <div className="ct-col ct-neutral">{coach}</div>
                <div className="ct-col ct-col-accent ct-good">{ours}</div>
                <div className="ct-col ct-neutral">{diy}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="faq-inner">
          <div className="section-tag visible">FAQ</div>
          <h2 className="section-title" style={{ opacity: 1, transform: "none", marginBottom: "3rem" }}>
            Everything You<br />Need to Know
          </h2>
          <div className="faq-list">
            {FAQ.map((item, i) => (
              <div
                key={i}
                className={"faq-item" + (openFaq === i ? " open" : "")}
              >
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{item.q}</span>
                  <span className="faq-chevron">{openFaq === i ? "−" : "+"}</span>
                </button>
                <div className="faq-a">
                  <p>{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-cta">
        <div className="pc-inner">
          <h2 className="pc-title">
            Ready to Stop Getting<br />
            <span className="pc-accent">Ignored by Employers?</span>
          </h2>
          <p className="pc-sub">Start your free trial today. No credit card required.</p>
          <a href="#checkout" className="btn-primary btn-large">
            <span>Get Started Free</span>
            <span>→</span>
          </a>
        </div>
        <div className="pc-ring r1" />
        <div className="pc-ring r2" />
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="logo-mark">◈</span>
            <span className="logo-text">ResumeAI</span>
          </div>
          <div className="footer-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
          </div>
          <p className="footer-copy">© 2025 ResumeAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
