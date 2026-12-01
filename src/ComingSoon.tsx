import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import logo from "./media/mool-logo.png";

const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}.jpg`;

function SunriseIllustration() {
    const rays = Array.from({ length: 17 }, (_, index) => {
        const angle = (-168 + index * 10.5) * (Math.PI / 180);
        const r1 = 56;
        const r2 = index % 2 === 0 ? 114 : 92;
        return {
            x1: 180 + Math.cos(angle) * r1,
            y1: 112 + Math.sin(angle) * r1,
            x2: 180 + Math.cos(angle) * r2,
            y2: 112 + Math.sin(angle) * r2,
        };
    });

    return (
        <svg
            className="cs-sunrise"
            viewBox="0 0 360 154"
            role="img"
            aria-label="Illustration of a rising sun over the horizon"
        >
            <defs>
                <linearGradient id="cs-sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f7ebd2" />
                    <stop offset="100%" stopColor="#fdf6e7" />
                </linearGradient>
                <linearGradient id="cs-sun" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffc83b" />
                    <stop offset="100%" stopColor="#f29b24" />
                </linearGradient>
            </defs>
            <rect width="360" height="154" rx="10" fill="url(#cs-sky)" />
            <g stroke="#3d243b" strokeWidth="1.4" strokeLinecap="round">
                {rays.map((ray, index) => (
                    <line key={index} x1={ray.x1} y1={ray.y1} x2={ray.x2} y2={ray.y2} />
                ))}
            </g>
            <path
                d="M 134 112 A 46 46 0 0 1 226 112 Z"
                fill="url(#cs-sun)"
                stroke="#3d243b"
                strokeWidth="1.8"
            />
            <line x1="48" y1="112" x2="312" y2="112" stroke="#3d243b" strokeWidth="1.6" strokeLinecap="round" />
            <path
                d="M 56 122 Q 112 106 164 118 T 288 124 L 246 136 Q 178 128 112 134 Z"
                fill="#f6e6c9"
                stroke="#3d243b"
                strokeWidth="1.5"
                strokeLinejoin="round"
            />
            <path
                d="M 164 126 Q 220 112 288 118 Q 252 136 196 138 Z"
                fill="#e26b3b"
                stroke="#3d243b"
                strokeWidth="1.5"
                strokeLinejoin="round"
            />
        </svg>
    );
}

const topCards = [
    {
        id: "special-message",
        eyebrow: "Featured Preview",
        title: "A Special Message to Our Readers",
        meta: "1 min read",
        variant: "message" as const,
    },
    {
        id: "politics-governance",
        eyebrow: "Politics & Governance",
        title: "Politics & Governance: Questions That Shape Public Life",
        meta: "2 min read",
        variant: "logo" as const,
    },
    {
        id: "society-knowledge",
        eyebrow: "Society & Knowledge",
        title: "Society & Knowledge: Analysis on Dharma and Society",
        meta: "2 min read",
        variant: "image" as const,
        image: "explains",
    },
];

const deskCards = [
    {
        id: "investigates",
        desk: "MOOL Investigates",
        icon: "◎",
        image: "investigates",
        title: "Who Guards the Offerings? The Growing Demand for Transparency in Temple Administration.",
        meta: "1 min read",
    },
    {
        id: "dharma",
        desk: "The Dharma Desk",
        icon: "☸",
        image: "dharma",
        title: "Shankaracharya and the Question of Dharma: Can Traditional Authority Be Ignored?",
        meta: "2 min read",
    },
    {
        id: "policy",
        desk: "The Policy Desk",
        icon: "⚖",
        image: "policy",
        title: "Reservation, Representation and Merit: Is India Ready for an Honest Debate?",
        meta: "2 min read",
    },
    {
        id: "debate",
        desk: "The Debate",
        icon: "◈",
        image: "debate",
        title: "Who Defines a Hindu? Identity, Practice and the Politics of Representation.",
        meta: "2 min read",
    },
];

export function ComingSoon() {
    const [activePopup, setActivePopup] = useState<"preview" | "article" | null>("preview");
    const [dispatchOpen, setDispatchOpen] = useState(false);
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                if (dispatchOpen) {
                    setDispatchOpen(false);
                } else if (activePopup === "preview") {
                    setActivePopup("article");
                } else if (activePopup === "article") {
                    setActivePopup(null);
                }
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [activePopup, dispatchOpen]);

    function handleDispatchSubmit(event: FormEvent) {
        event.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
    }

    function closePreviewToArticle() {
        setActivePopup("article");
    }

    return (
        <div className="cs-shell">
            <header className="cs-topbar">
                <img
                    className="cs-topbar-logo"
                    src={logo}
                    alt="MOOL. Back to the Roots. Forward to the Future."
                />
            </header>

            <main className="cs-stage">
                {/* Dimmed Editorial Website Backdrop */}
                <div className="cs-backdrop" aria-hidden="true">
                    <div className="cs-mini-nav">
                        <div className="cs-mini-nav-left">
                            <img className="cs-mini-logo" src={logo} alt="" />
                            <span className="cs-mini-links">
                                <span>Dharma</span>
                                <span>Society</span>
                                <span>Governance</span>
                                <span>Ideas</span>
                            </span>
                        </div>
                        <div className="cs-mini-nav-right">
                            <span className="cs-mini-search">Search…</span>
                            <span className="cs-mini-btn">Subscribe</span>
                        </div>
                    </div>

                    <div className="cs-hero-preview">
                        <img className="cs-hero-bg" src={asset("investigates")} alt="" />
                        <div className="cs-hero-vignette" />
                        <span className="cs-hero-arrow left">‹</span>
                        <span className="cs-hero-arrow right">›</span>
                        <div className="cs-hero-dots">
                            <span className="active" />
                            <span />
                            <span />
                            <span />
                            <span />
                        </div>
                    </div>

                    <div className="cs-preview-wrap">
                        <div className="cs-top-grid">
                            {topCards.map((card) => (
                                <button
                                    key={card.id}
                                    type="button"
                                    className="cs-card cs-card-trigger"
                                    tabIndex={-1}
                                    onClick={() => setActivePopup("preview")}
                                >
                                    <div className={`cs-card-thumb ${card.variant}`}>
                                        {card.variant === "image" && card.image ? (
                                            <img src={asset(card.image)} alt="" />
                                        ) : (
                                            <img className="cs-thumb-logo" src={logo} alt="" />
                                        )}
                                    </div>
                                    <div className="cs-card-body">
                                        <span className="cs-card-eyebrow">{card.eyebrow}</span>
                                        <h2 className="cs-card-title">{card.title}</h2>
                                        <span className="cs-card-meta">{card.meta}</span>
                                    </div>
                                </button>
                            ))}
                        </div>

                        <div className="cs-desk-grid">
                            {deskCards.map((item) => (
                                <article key={item.id} className="cs-desk-card">
                                    <div className="cs-desk-header">
                                        <span className="cs-desk-icon">{item.icon}</span>
                                        <span>{item.desk}</span>
                                    </div>
                                    <div className="cs-desk-thumb">
                                        <img src={asset(item.image)} alt="" />
                                    </div>
                                    <div className="cs-desk-body">
                                        <h3>{item.title}</h3>
                                        <span className="cs-card-meta">{item.meta}</span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Frosted dark wash over the editorial preview */}
                <div className="cs-wash" />

                {/* Hero Coming Soon Display */}
                <div className="cs-coming-soon-wrap">
                    <h1 className="cs-coming-soon">COMING SOON</h1>
                </div>

                {/* Featured Preview Modal */}
                {activePopup === "preview" && !dispatchOpen && (
                    <div
                        className="cs-modal-backdrop"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="cs-preview-title"
                        onClick={(event) => {
                            if (event.target === event.currentTarget) closePreviewToArticle();
                        }}
                    >
                        <div className="cs-modal">
                            <div className="cs-modal-bar">
                                <button
                                    type="button"
                                    className="cs-modal-close"
                                    aria-label="Close preview"
                                    onClick={closePreviewToArticle}
                                >
                                    ×
                                </button>
                            </div>
                            <div className="cs-modal-content">
                                <div className="cs-modal-art">
                                    <SunriseIllustration />
                                </div>
                                <span className="cs-modal-pill">FEATURED PREVIEW</span>
                                <h2 id="cs-preview-title" className="cs-modal-title">
                                    A Special Message to Our Readers
                                </h2>
                                <p>
                                    We are preparing for our full launch. Stay tuned for in-depth
                                    analysis and exclusive reports on Dharma and Society.
                                </p>
                                <p>
                                    This article is a preview of what is to come. Our mission is to
                                    explore the roots of Indian thought and to chart a new
                                    intellectual course for the future.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Founding Editorial Article Popup */}
                {activePopup === "article" && !dispatchOpen && (
                    <div
                        className="cs-modal-backdrop"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="cs-editorial-title"
                        onClick={(event) => {
                            if (event.target === event.currentTarget) setActivePopup(null);
                        }}
                    >
                        <article className="cs-modal cs-editorial-modal">
                            <div className="cs-modal-bar">
                                <button
                                    type="button"
                                    className="cs-modal-close"
                                    aria-label="Close article"
                                    onClick={() => setActivePopup(null)}
                                >
                                    ×
                                </button>
                            </div>
                            <div className="cs-editorial-body">
                                <span className="cs-editorial-eyebrow">FOUNDING EDITORIAL</span>
                                <h2 id="cs-editorial-title" className="cs-editorial-title">
                                    THE ROOTS OF A RENEWAL
                                </h2>
                                <p className="cs-editorial-subtitle">
                                    Know Your Roots. Reclaim Your Narrative.
                                </p>
                                <div className="cs-editorial-rule" aria-hidden="true" />

                                <div className="cs-editorial-copy">
                                    <p>
                                        A civilisation that forgets its roots eventually loses its
                                        identity. A society that allows others to define its
                                        history, traditions and values risks losing its own voice.
                                    </p>
                                    <p>
                                        India stands at a crucial juncture. Its civilisational
                                        heritage is repeatedly subjected to political convenience,
                                        selective interpretations and ideological narratives. From
                                        the Congress establishment to the BJP establishment, no
                                        political authority should be beyond scrutiny. Equally,
                                        those who invoke Dharma for personal influence, political
                                        patronage or commercial interests must be answerable to the
                                        very traditions they claim to represent.
                                    </p>
                                    <p className="cs-editorial-callout">
                                        MOOL emerges from this necessity.
                                    </p>
                                    <p>
                                        We are an independent platform for ideas, opinions and
                                        perspectives rooted in India&apos;s civilisational
                                        consciousness. Our engagement spans politics, governance,
                                        society, history, culture and Paramparā.
                                    </p>
                                    <p>
                                        We do not exist to echo political establishments or offer
                                        unquestioning allegiance to authority. We believe that
                                        respecting tradition does not mean abandoning critical
                                        inquiry. Preserving Dharma requires knowledge,
                                        responsibility and intellectual courage.
                                    </p>
                                    <p>
                                        The future of a civilisation depends not only on what it
                                        inherits, but on what it chooses to preserve and pass
                                        forward. The battle for its identity is also a battle of
                                        ideas, institutions and narratives.
                                    </p>
                                    <p>
                                        MOOL is a beginning, built with conviction despite
                                        limitations and risks. We intend to grow through
                                        independent voices, meaningful contributions and people who
                                        believe this endeavour deserves to exist.
                                    </p>
                                    <p>
                                        We welcome writers, researchers, thinkers and collaborators.
                                        If you believe in this purpose, contribute, collaborate or
                                        reach out to support us.
                                    </p>
                                </div>

                                <div className="cs-editorial-rule" aria-hidden="true" />
                                <p className="cs-editorial-closing">
                                    Preserve the roots. Strengthen the foundation. The stronger the
                                    foundation, the stronger the force that rises from it.
                                </p>
                                <p className="cs-editorial-sign">MOOL &nbsp;|&nbsp; Know Your Roots.</p>

                                <div className="cs-editorial-footer">
                                    <span>MOOL &nbsp;|&nbsp; INDEPENDENT IDEAS &amp; OPINION</span>
                                    <span>Back to the Roots. Forward to the Future.</span>
                                </div>
                            </div>
                        </article>
                    </div>
                )}

                {/* MOOL Dispatch Modal */}
                {dispatchOpen && (
                    <div
                        className="cs-modal-backdrop"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="cs-dispatch-title"
                        onClick={(event) => {
                            if (event.target === event.currentTarget) setDispatchOpen(false);
                        }}
                    >
                        <div className="cs-modal">
                            <div className="cs-modal-bar">
                                <button
                                    type="button"
                                    className="cs-modal-close"
                                    aria-label="Close dispatch"
                                    onClick={() => setDispatchOpen(false)}
                                >
                                    ×
                                </button>
                            </div>
                            <div className="cs-modal-content">
                                <span className="cs-modal-pill">NEWSLETTER</span>
                                <h2 id="cs-dispatch-title" className="cs-modal-title">
                                    MOOL Dispatch
                                </h2>
                                <p>
                                    Receive our launch edition and weekly briefings on Dharma,
                                    Society, Governance, and Ideas.
                                </p>
                                {subscribed ? (
                                    <p className="cs-dispatch-thanks">
                                        Thank you. We have noted <strong>{email}</strong> for our
                                        upcoming launch dispatch.
                                    </p>
                                ) : (
                                    <form className="cs-dispatch-form" onSubmit={handleDispatchSubmit}>
                                        <input
                                            type="email"
                                            required
                                            placeholder="Enter your email address"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            aria-label="Email address"
                                        />
                                        <button type="submit">Notify Me</button>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <button
                type="button"
                className="cs-dispatch-bar"
                onClick={() => setDispatchOpen(true)}
            >
                <span className="cs-dispatch-label">MOOL Dispatch</span>
                <span className="cs-dispatch-arrow" aria-hidden="true">→</span>
            </button>
        </div>
    );
}
