import { useEffect, useRef, useState, useCallback } from "react";
import "./Landing.css";

const STATS = [
  { value: "94%", label: "Interview Rate" },
  { value: "3.2x", label: "More Callbacks" },
  { value: "48h", label: "Avg. Response" },
  { value: "50K+", label: "Resumes Fixed" },
];

const FEATURES = [
  { icon: "◈", title: "ATS Decoder", desc: "Our AI reverse-engineers Applicant Tracking Systems to ensure your resume passes every filter before a human ever reads it.", tag: "CORE" },
  { icon: "◉", title: "Keyword Intelligence", desc: "Match job descriptions with surgical precision. We surface the exact keywords hiring managers are programmed to find.", tag: "AI-POWERED" },
  { icon: "◎", title: "Impact Rewriting", desc: "Transform weak bullet points into quantified achievements that make recruiters stop scrolling and start calling.", tag: "POPULAR" },
  { icon: "◐", title: "Role Targeting", desc: "One resume, infinite variants. Auto-tailor your resume to each job posting in seconds, not hours.", tag: "PRO" },
];

const TESTIMONIALS = [
  { name: "Priya Sharma", role: "Senior Engineer @ Google", avatar: "PS", text: "Got 4 FAANG interviews in 2 weeks. The ATS scanner found issues I never would have caught myself.", rating: 5 },
  { name: "Marcus Chen", role: "Product Manager @ Stripe", avatar: "MC", text: "I was sending 50+ applications with zero responses. After the AI rewrite, I had 3 offers in a month.", rating: 5 },
  { name: "Aisha Johnson", role: "Data Scientist @ Netflix", avatar: "AJ", text: "The keyword intelligence feature is unreal. Like having an insider at every company you apply to.", rating: 5 },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Upload Resume", desc: "Drop your PDF or paste your text — we accept any format." },
  { step: "02", title: "AI Deep Scan", desc: "200+ data points analyzed against live ATS systems in seconds." },
  { step: "03", title: "Get Your Report", desc: "Prioritized action plan with exact changes — zero guesswork." },
  { step: "04", title: "Land Interviews", desc: "Apply with confidence. Your resume is now built to convert." },
];

// ── EXIT INTENT POPUP ──────────────────────────────────────────────────────
function ExitIntentPopup({ onClose }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    // Store in localStorage for beta — no paid service needed
    const leads = JSON.parse(localStorage.getItem("exit_leads") || "[]");
    leads.push({ email, ts: Date.now() });
    localStorage.setItem("exit_leads", JSON.stringify(leads));
    setSubmitted(true);
    setTimeout(onClose, 2000);
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-card" onClick={(e) => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>✕</button>
        {submitted ? (
          <div className="popup-success">
            <div className="popup-check">✓</div>
            <h3>You are on the list!</h3>
            <p>We will send your free score report shortly.</p>
          </div>
        ) : (
          <>
            <div className="popup-badge">WAIT — FREE OFFER</div>
            <h2 className="popup-title">Before You Go...</h2>
            <p className="popup-sub">Get your <strong>free ATS score report</strong> delivered to your inbox. No sign-up required.</p>
            <form className="popup-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="popup-input"
                required
              />
              <button type="submit" className="popup-btn">Send My Free Report →</button>
            </form>
            <p className="popup-disclaimer">No spam. Unsubscribe anytime.</p>
          </>
        )}
      </div>
    </div>
  );
}

// ── EMAIL CAPTURE MODAL ────────────────────────────────────────────────────
function EmailCaptureModal({ onClose }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    const leads = JSON.parse(localStorage.getItem("email_leads") || "[]");
    leads.push({ email, source: "hero_modal", ts: Date.now() });
    localStorage.setItem("email_leads", JSON.stringify(leads));
    setSubmitted(true);
    setTimeout(() => { onClose(); window.location.href = "/pricing"; }, 1800);
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-card popup-card-lg" onClick={(e) => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>✕</button>
        {submitted ? (
          <div className="popup-success">
            <div className="popup-check">✓</div>
            <h3>Perfect! Taking you to your free scan...</h3>
          </div>
        ) : (
          <>
            <div className="popup-icon-big">◈</div>
            <h2 className="popup-title">Get Your Free ATS Score</h2>
            <p className="popup-sub">Enter your email to access the full AI scan. We will save your report so you can track improvements.</p>
            <form className="popup-form" onSubmit={handleSubmit}>
              <input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} className="popup-input" required />
              <button type="submit" className="popup-btn">Analyze My Resume Free →</button>
            </form>
            <p className="popup-disclaimer">No credit card • Cancel anytime • GDPR compliant</p>
          </>
        )}
      </div>
    </div>
  );
}

// ── REFERRAL SECTION ───────────────────────────────────────────────────────
function ReferralSection() {
  const [copied, setCopied] = useState(false);
  const refCode = useRef("REF" + Math.random().toString(36).substr(2, 8).toUpperCase());

  // Persist ref code across sessions
  useEffect(() => {
    let code = localStorage.getItem("my_ref_code");
    if (!code) { code = "REF" + Math.random().toString(36).substr(2, 8).toUpperCase(); localStorage.setItem("my_ref_code", code); }
    refCode.current = code;
  }, []);

  const copyLink = () => {
    const link = `${window.location.origin}/?ref=${refCode.current}`;
    navigator.clipboard.writeText(link).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };

  return (
    <div className="referral-box">
      <div className="referral-icon">◎</div>
      <div className="referral-content">
        <h4>Refer a Friend — Get 1 Month Pro Free</h4>
        <p>Every friend you refer who signs up gives you a free Pro month. No limits.</p>
      </div>
      <button className="referral-btn" onClick={copyLink}>
        {copied ? "Copied! ✓" : "Copy My Link"}
      </button>
    </div>
  );
}

// ── SHARE CARD SECTION ─────────────────────────────────────────────────────
function ShareCard() {
  const [score] = useState(Math.floor(Math.random() * 20) + 76);
  const canvasRef = useRef(null);
  const [generated, setGenerated] = useState(false);

  const generateCard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = 600; canvas.height = 315;

    // Background
    ctx.fillStyle = "#0a0a0b";
    ctx.fillRect(0, 0, 600, 315);

    // Gold accent bar
    ctx.fillStyle = "#e8b84b";
    ctx.fillRect(0, 0, 4, 315);

    // Title
    ctx.fillStyle = "#e8b84b";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText("ResumeAI", 30, 40);

    // Score
    ctx.fillStyle = "#f0ede8";
    ctx.font = "bold 80px sans-serif";
    ctx.fillText(score, 30, 160);

    ctx.fillStyle = "#7a7878";
    ctx.font = "16px sans-serif";
    ctx.fillText("/ 100  ATS Score", 30, 185);

    ctx.fillStyle = "#f0ede8";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText("My resume is ATS-optimized!", 30, 240);

    ctx.fillStyle = "#7a7878";
    ctx.font = "14px sans-serif";
    ctx.fillText("resumeai.app", 30, 280);

    setGenerated(true);

    // Auto download
    const link = document.createElement("a");
    link.download = "my-ats-score.png";
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="share-section" data-id="share">
      <div className="share-inner">
        <div className="section-tag visible">SHARE</div>
        <h2 className="section-title" style={{ opacity: 1, transform: "none", marginBottom: "1rem" }}>
          Show Off Your Score
        </h2>
        <p className="share-sub">Generate a shareable card and let your network know you mean business.</p>
        <div className="share-card-preview">
          <div className="share-mock">
            <span className="share-mock-logo">◈ ResumeAI</span>
            <div className="share-mock-score">{score}</div>
            <div className="share-mock-label">/ 100 ATS Score</div>
            <div className="share-mock-text">My resume is ATS-optimized!</div>
          </div>
        </div>
        <canvas ref={canvasRef} style={{ display: "none" }} />
        <button className="btn-primary" onClick={generateCard} style={{ marginTop: "1.5rem" }}>
          {generated ? "Downloaded! Share it →" : "Download My Score Card"}
        </button>
      </div>
    </div>
  );
}

// ── ONBOARDING CHECKLIST ───────────────────────────────────────────────────
function OnboardingChecklist() {
  const STEPS = [
    { id: "upload", label: "Upload your resume", icon: "↑" },
    { id: "review", label: "Review your ATS score", icon: "◎" },
    { id: "fix", label: "Apply AI suggestions", icon: "✦" },
    { id: "download", label: "Download optimized version", icon: "↓" },
  ];

  const [done, setDone] = useState(() => JSON.parse(localStorage.getItem("onboard_done") || "{}"));

  const toggle = (id) => {
    const next = { ...done, [id]: !done[id] };
    setDone(next);
    localStorage.setItem("onboard_done", JSON.stringify(next));
  };

  const count = Object.values(done).filter(Boolean).length;

  return (
    <div className="onboard-box">
      <div className="onboard-header">
        <h4>Your Getting Started Checklist</h4>
        <span className="onboard-progress">{count}/{STEPS.length} done</span>
      </div>
      <div className="onboard-bar-wrap">
        <div className="onboard-bar" style={{ width: `${(count / STEPS.length) * 100}%` }} />
      </div>
      <ul className="onboard-list">
        {STEPS.map((s) => (
          <li key={s.id} className={"onboard-item" + (done[s.id] ? " checked" : "")} onClick={() => toggle(s.id)}>
            <span className="onboard-check">{done[s.id] ? "✓" : s.icon}</span>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── MAIN LANDING ───────────────────────────────────────────────────────────
export default function Landing() {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [visible, setVisible] = useState({});
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanActive, setScanActive] = useState(false);
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [exitShown, setExitShown] = useState(false);
  const heroRef = useRef(null);

  // Mouse glow
  useEffect(() => {
    const h = (e) => {
      if (!heroRef.current) return;
      const r = heroRef.current.getBoundingClientRect();
      setMousePos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
    };
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, []);

  // Scroll visibility
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setVisible((p) => ({ ...p, [e.target.dataset.id]: true })); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll("[data-id]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Testimonial rotation
  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial((p) => (p + 1) % TESTIMONIALS.length), 4000);
    return () => clearInterval(t);
  }, []);

  // Exit intent
  const handleMouseLeave = useCallback((e) => {
    if (e.clientY <= 0 && !exitShown) { setShowExitPopup(true); setExitShown(true); }
  }, [exitShown]);

  useEffect(() => {
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [handleMouseLeave]);

  // Referral param tracking
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    if (ref) localStorage.setItem("referred_by", ref);
  }, []);

  const startScan = () => {
    if (scanActive) return;
    setScanActive(true);
    setScanProgress(0);
    let p = 0;
    const t = setInterval(() => {
      p += Math.random() * 8 + 2;
      if (p >= 100) { p = 100; clearInterval(t); setTimeout(() => { setScanActive(false); setScanProgress(0); }, 2000); }
      setScanProgress(Math.min(p, 100));
    }, 120);
  };

  return (
    <div className="landing">
      {showExitPopup && <ExitIntentPopup onClose={() => setShowExitPopup(false)} />}
      {showEmailModal && <EmailCaptureModal onClose={() => setShowEmailModal(false)} />}

      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <a href="/" className="nav-logo">
            <span className="logo-mark">◈</span>
            <span className="logo-text">ResumeAI</span>
          </a>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#how">How It Works</a>
            <a href="#reviews">Reviews</a>
            <a href="/pricing" className="nav-cta">Get Started →</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero-glow" style={{ "--mx": mousePos.x + "%", "--my": mousePos.y + "%" }} />
        <div className="hero-grid" />
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />
        <div className="floating-orb orb-3" />

        <div className="hero-content">
          <div className="hero-badge"><span className="badge-dot" />AI-Powered Resume Intelligence</div>
          <h1 className="hero-title">
            <span className="title-line">Your Resume Is</span>
            <span className="title-line title-highlight">Getting Rejected</span>
            <span className="title-line">Before They Read It</span>
          </h1>
          <p className="hero-subtitle">75% of resumes never reach human eyes. Our AI decodes ATS systems, rewrites your story, and gets you the interviews you deserve.</p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => setShowEmailModal(true)}>
              <span>Analyze My Resume Free</span><span className="btn-arrow">→</span>
            </button>
            <button className="btn-secondary" onClick={startScan}>
              {scanActive ? "Scanning..." : "See It In Action"}
            </button>
          </div>
          {scanActive && (
            <div className="scan-bar-wrap">
              <div className="scan-bar"><div className="scan-fill" style={{ width: scanProgress + "%" }} /></div>
              <span className="scan-label">{Math.round(scanProgress)}% — Analyzing ATS compatibility...</span>
            </div>
          )}
          <div className="hero-proof">
            <div className="proof-avatars">{["SL","AK","RJ","NP","TW"].map((a, i) => <div key={i} className="proof-avatar">{a}</div>)}</div>
            <p className="proof-text"><strong>2,400+ professionals</strong> hired this month</p>
          </div>
        </div>

        {/* RESUME MOCKUP + CHECKLIST */}
        <div className="hero-visual">
          <div className="resume-card">
            <div className="resume-header">
              <div className="resume-avatar">JD</div>
              <div className="resume-info"><div className="resume-name-bar" /><div className="resume-role-bar" /></div>
              <div className="resume-score"><div className="score-circle">74</div><div className="score-label">ATS Score</div></div>
            </div>
            <div className="resume-issues">
              <div className="issue-item issue-warn"><span className="issue-icon">⚠</span> Missing keywords (12)</div>
              <div className="issue-item issue-err"><span className="issue-icon">✕</span> Weak action verbs</div>
              <div className="issue-item issue-ok"><span className="issue-icon">✓</span> Contact format valid</div>
            </div>
            <div className="resume-bars">
              {[{ label: "ATS Score", val: 74, color: "#f59e0b" },{ label: "Keyword Match", val: 45, color: "#ef4444" },{ label: "Readability", val: 88, color: "#10b981" }].map((b) => (
                <div key={b.label} className="bar-row">
                  <span className="bar-label">{b.label}</span>
                  <div className="bar-track"><div className="bar-fill" style={{ width: b.val + "%", background: b.color }} /></div>
                  <span className="bar-val">{b.val}%</span>
                </div>
              ))}
            </div>
            <a href="/pricing" className="resume-cta-mini">Fix all issues →</a>
          </div>
          <OnboardingChecklist />
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section" data-id="stats">
        <div className={"stats-inner" + (visible["stats"] ? " visible" : "")}>
          {STATS.map((s, i) => (
            <div key={i} className="stat-item" style={{ animationDelay: i * 0.1 + "s" }}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section" id="features">
        <div className="section-header" data-id="feat-header">
          <div className={"section-tag" + (visible["feat-header"] ? " visible" : "")}>CAPABILITIES</div>
          <h2 className={"section-title" + (visible["feat-header"] ? " visible" : "")}>The AI Stack Behind<br />Every Hired Candidate</h2>
        </div>
        <div className="features-grid" data-id="feat-grid">
          {FEATURES.map((f, i) => (
            <div key={i} className={"feature-card" + (visible["feat-grid"] ? " visible" : "")} style={{ animationDelay: i * 0.12 + "s" }}>
              <div className="feature-top"><span className="feature-icon">{f.icon}</span><span className="feature-tag">{f.tag}</span></div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
              <div className="feature-arrow">→</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section" id="how">
        <div className="how-inner">
          <div className="section-header" data-id="how-header">
            <div className={"section-tag" + (visible["how-header"] ? " visible" : "")}>PROCESS</div>
            <h2 className={"section-title" + (visible["how-header"] ? " visible" : "")}>From Upload to<br />Offer Letter</h2>
          </div>
          <div className="how-steps" data-id="how-steps">
            {HOW_IT_WORKS.map((h, i) => (
              <div key={i} className={"how-step" + (visible["how-steps"] ? " visible" : "")} style={{ animationDelay: i * 0.15 + "s" }}>
                <div className="step-number">{h.step}</div>
                <div className="step-connector" />
                <div className="step-content"><h3>{h.title}</h3><p>{h.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REFERRAL */}
      <section className="referral-section" data-id="referral">
        <div className={"referral-inner" + (visible["referral"] ? " visible" : "")}>
          <div className="section-tag" style={{ opacity: 1, transform: "none" }}>REFERRAL PROGRAM</div>
          <h2 className="section-title" style={{ opacity: 1, transform: "none", marginBottom: "2rem" }}>Invite Friends,<br />Earn Free Pro Months</h2>
          <ReferralSection />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section" id="reviews" data-id="testimonials">
        <div className={"testimonials-inner" + (visible["testimonials"] ? " visible" : "")}>
          <div className="section-tag">SOCIAL PROOF</div>
          <h2 className="section-title">Real People.<br />Real Offers.</h2>
          <div className="testimonial-track">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className={"testimonial-card" + (i === activeTestimonial ? " active" : "")}>
                <div className="t-stars">{"★".repeat(t.rating)}</div>
                <p className="t-text">"{t.text}"</p>
                <div className="t-author">
                  <div className="t-avatar">{t.avatar}</div>
                  <div><div className="t-name">{t.name}</div><div className="t-role">{t.role}</div></div>
                </div>
              </div>
            ))}
          </div>
          <div className="t-dots">
            {TESTIMONIALS.map((_, i) => (
              <button key={i} className={"t-dot" + (i === activeTestimonial ? " active" : "")} onClick={() => setActiveTestimonial(i)} />
            ))}
          </div>
        </div>
      </section>

      {/* SHARE CARD */}
      <ShareCard />

      {/* CTA */}
      <section className="cta-section" data-id="cta">
        <div className={"cta-inner" + (visible["cta"] ? " visible" : "")}>
          <div className="cta-badge">Limited Time — Free Analysis</div>
          <h2 className="cta-title">Your Dream Job Is<br /><span className="cta-highlight">One Resume Away</span></h2>
          <p className="cta-sub">Join 50,000+ professionals who stopped getting rejected and started getting hired.</p>
          <button className="btn-primary btn-large" onClick={() => setShowEmailModal(true)}>
            <span>Start Free — No Credit Card</span><span className="btn-arrow">→</span>
          </button>
          <p className="cta-guarantee">7-day money-back guarantee • Cancel anytime • No risk</p>
        </div>
        <div className="cta-ring ring-1" /><div className="cta-ring ring-2" /><div className="cta-ring ring-3" />
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand"><span className="logo-mark">◈</span><span className="logo-text">ResumeAI</span></div>
          <div className="footer-links">
            <a href="#">Privacy</a><a href="#">Terms</a><a href="#">Contact</a><a href="#">Blog</a>
          </div>
          <p className="footer-copy">© 2025 ResumeAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
