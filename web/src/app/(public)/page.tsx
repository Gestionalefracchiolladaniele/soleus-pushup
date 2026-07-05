import { AquariumWidget } from '@/components/AquariumWidget';
import { AuroraBackground } from '@/components/AuroraBackground';
import { CountDown } from '@/components/CountDown';
import { CountUp } from '@/components/CountUp';
import { Reveal } from '@/components/Reveal';
import { Button, Eyebrow } from '@/components/ui';

/**
 * Landing — faithful to design/prototypes/SoleUp Landing.dc.html, with the two
 * mandated corrections (CLAUDE.md/DESIGN.md):
 *  1. NO fake testimonials section.
 *  2. Hero microcopy: "Free plan — no credit card" (web needs a free login;
 *     the extension stays usable as a guest). Not "free forever / no signup".
 * Sections: Nav · Hero(video) · How it works · Science · Benefits · World · CTA · Footer.
 */
export default function LandingPage() {
  return (
    <main>
      {/* ── HERO (full-bleed video background, text overlaid) ── */}
      <section
        style={{
          minHeight: '92vh',
          display: 'flex',
          alignItems: 'center',
          padding: '88px clamp(20px,5vw,60px) 72px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* solid dark base behind the video → no logo flash while it loads */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 70% 40%, #14323f 0%, #0c2530 45%, var(--bg-deep) 100%)',
            zIndex: 0,
          }}
        />
        {/* full-screen background video (loads eagerly; base shows underneath meanwhile).
            Scaled up + anchored top-left so the lower-right corner — where the Gemini
            watermark sits — is pushed outside the visible frame. */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'left top',
            transform: 'scale(1.08)',
            transformOrigin: 'left top',
            zIndex: 0,
          }}
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        {/* darkening + brand-tinted overlay for legibility over the video */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(10,31,43,0.94) 0%, rgba(10,31,43,0.82) 42%, rgba(10,31,43,0.45) 72%, rgba(10,31,43,0.25) 100%)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 72% 38%, rgba(255,138,91,0.10) 0%, transparent 55%)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
        {/* large transparent logo, lower-right — decorative, fully inside the frame */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/soleup-icon.png"
          alt=""
          aria-hidden
          className="su-hero-logo"
          style={{
            position: 'absolute',
            right: 'clamp(10px,3vw,48px)',
            bottom: 'clamp(180px,26vh,300px)',
            width: 'clamp(160px,20vw,280px)',
            height: 'auto',
            objectFit: 'contain',
            opacity: 0.13,
            zIndex: 1,
            pointerEvents: 'none',
            filter: 'drop-shadow(0 0 50px rgba(255,138,91,0.3))',
          }}
        />
        <div className="su-container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: 620 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(255,200,97,0.08)',
                border: '1px solid rgba(255,200,97,0.22)',
                borderRadius: 9999,
                padding: '6px 14px',
                marginBottom: 32,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: 'var(--sun)',
                  animation: 'su-dotPulse 2s ease-in-out infinite',
                }}
              />
              <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--sun)' }}>
                Science-backed
              </span>
            </div>
            <h1
              className="su-display su-hero-h1"
              style={{
                fontSize: 54,
                fontWeight: 800,
                lineHeight: 1.13,
                letterSpacing: '-0.03em',
                marginBottom: 18,
                textShadow: '0 2px 30px rgba(0,0,0,0.5)',
              }}
            >
              <span style={{ color: 'var(--text-high)', display: 'block' }}>
                You&apos;ve been sitting
              </span>
              <span className="su-shine" style={{ display: 'block' }}>
                for hours.
              </span>
            </h1>
            <p
              style={{
                fontSize: 23,
                fontWeight: 500,
                color: 'var(--text-high)',
                marginBottom: 28,
                lineHeight: 1.4,
                letterSpacing: '-0.01em',
              }}
            >
              Your body already knows.
            </p>
            <p
              style={{
                fontSize: 17,
                color: 'var(--text-mid)',
                lineHeight: 1.7,
                maxWidth: 480,
                marginBottom: 44,
              }}
            >
              SoleUp sends a gentle reminder while you work. 60 seconds of heel raises from your
              chair — no standing, no sweat. More energy, sharper focus, less tension. Starting
              today.
            </p>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
              <Button variant="reward" href="/login" style={{ fontSize: 16, padding: '15px 32px' }}>
                Get started — it&apos;s free
              </Button>
              <Button
                variant="secondary"
                href="#how"
                style={{
                  borderColor: 'rgba(157,184,181,0.28)',
                  color: 'var(--text-high)',
                  fontWeight: 500,
                }}
              >
                See how it works ↓
              </Button>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-mid)', marginTop: 24 }}>
              Free plan — no credit card · Works on any website
            </p>
          </div>
        </div>

        {/* caption block — lower-right, large. The "60" counts down to 0 and
            "seconds" shimmers like the hero headline. */}
        <div
          className="su-hero-caption"
          style={{
            position: 'absolute',
            bottom: 'clamp(36px,8vh,72px)',
            right: 'clamp(20px,5vw,60px)',
            zIndex: 2,
            textAlign: 'right',
          }}
        >
          <div
            className="su-display"
            style={{
              fontSize: 'clamp(40px,7vw,84px)',
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: '-0.03em',
              color: 'var(--text-high)',
              textShadow: '0 2px 24px rgba(0,0,0,0.55)',
            }}
          >
            <CountDown from={60} style={{ fontVariantNumeric: 'tabular-nums' }} />{' '}
            <span className="su-shine">seconds</span>
          </div>
          <div
            style={{
              fontSize: 'clamp(13px,1.6vw,18px)',
              fontWeight: 600,
              color: 'var(--text-mid)',
              marginTop: 10,
              letterSpacing: '0.01em',
            }}
          >
            from your chair · no equipment
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section
        id="how"
        style={{
          padding: '96px clamp(20px,5vw,60px)',
          background: 'var(--bg-deep)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <AuroraBackground />
        <SectionSeam where="top" />
        <SectionSeam where="bottom" />
        <div className="su-container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 32, marginBottom: 56 }}>
            <div style={{ flex: 1 }}>
              <Eyebrow>How it works</Eyebrow>
              <h2
                className="su-display"
                style={{
                  fontSize: 40,
                  fontWeight: 700,
                  color: 'var(--text-high)',
                  lineHeight: 1.2,
                }}
              >
                Three steps.
                <br />
                One minute.
              </h2>
            </div>
          </div>
          <div
            className="su-stack-md"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}
          >
            {HOW_STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 120} style={stepCard}>
                <div style={stepNum}>{`0${i + 1}`}</div>
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: 'var(--text-high)',
                    margin: '20px 0 10px',
                  }}
                >
                  {s.title}
                </h3>
                <p style={{ fontSize: 15, color: 'var(--text-mid)', lineHeight: 1.65 }}>{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCIENCE ── */}
      <section
        id="science"
        style={{
          padding: '96px clamp(20px,5vw,60px)',
          background: 'var(--bg-deep)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <AuroraBackground />
        <SectionSeam where="top" />
        <SectionSeam where="bottom" />
        <div className="su-container" style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              background: 'var(--bg-elevated)',
              borderRadius: 24,
              padding: 'clamp(28px,4vw,56px)',
              border: '1px solid rgba(255,200,97,0.08)',
              boxShadow: '0 0 80px rgba(255,138,91,0.03)',
            }}
          >
            <div
              className="su-cols-2"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 64,
                alignItems: 'start',
                marginBottom: 52,
              }}
            >
              <div>
                <Eyebrow>The science</Eyebrow>
                <h2
                  className="su-display"
                  style={{
                    fontSize: 36,
                    fontWeight: 700,
                    color: 'var(--text-high)',
                    lineHeight: 1.25,
                    marginBottom: 24,
                  }}
                >
                  A discovery worth
                  <br />
                  knowing about.
                </h2>
                <p
                  style={{
                    fontSize: 16,
                    color: 'var(--text-mid)',
                    lineHeight: 1.75,
                    marginBottom: 28,
                  }}
                >
                  The soleus — a small muscle in your calf — can keep working even while you sit. A
                  2022 University of Houston study suggests that activating the soleus while seated
                  may support healthier post-meal metabolism. Studies on short, frequent movement
                  breaks also point to steadier energy through the day. No cardiovascular effort
                  required.
                </p>
                <a
                  href="https://www.cell.com/iscience/fulltext/S2589-0042(22)01191-8"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: 14,
                    color: 'var(--sun)',
                    textDecoration: 'none',
                    fontWeight: 600,
                  }}
                >
                  Read the research →
                </a>
              </div>
              {/* Animated SVG line chart — energy through the workday (from prototype) */}
              <div style={{ paddingTop: 4 }}>
                <p
                  style={{
                    fontSize: 12,
                    color: 'var(--text-low)',
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: 16,
                  }}
                >
                  Energy levels through your workday
                </p>

                {/* Legend */}
                <div style={{ display: 'flex', gap: 20, marginBottom: 16, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <div
                      style={{
                        width: 20,
                        height: 2,
                        background: 'rgba(157,184,181,0.35)',
                        borderRadius: 2,
                      }}
                    />
                    <span style={{ fontSize: 12, color: 'var(--text-low)' }}>Without breaks</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <div
                      style={{
                        width: 20,
                        height: 2.5,
                        background: 'linear-gradient(to right,var(--coral),var(--sun))',
                        borderRadius: 2,
                      }}
                    />
                    <span style={{ fontSize: 12, color: 'var(--coral)', fontWeight: 600 }}>
                      With SoleUp
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: 'var(--coral)',
                      }}
                    />
                    <span style={{ fontSize: 12, color: 'var(--text-mid)' }}>Exercise</span>
                  </div>
                </div>

                {/* SVG chart */}
                <div
                  style={{
                    background: 'rgba(0,0,0,0.2)',
                    borderRadius: 14,
                    padding: '18px 16px 10px',
                    border: '1px solid rgba(255,255,255,0.05)',
                    position: 'relative',
                  }}
                >
                  <svg
                    viewBox="0 0 440 140"
                    width="100%"
                    preserveAspectRatio="none"
                    style={{ display: 'block', height: 160, overflow: 'visible' }}
                  >
                    <defs>
                      <linearGradient id="soleGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#FF8A5B" />
                        <stop offset="100%" stopColor="#FFC861" />
                      </linearGradient>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                        <feMerge>
                          <feMergeNode in="coloredBlur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Grid lines */}
                    <line x1="0" y1="30" x2="440" y2="30" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                    <line x1="0" y1="70" x2="440" y2="70" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                    <line x1="0" y1="110" x2="440" y2="110" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

                    {/* Area fill under SoleUp line */}
                    <path
                      d="M 0,36 C 20,37 38,41 52,44 L 68,18 C 82,32 91,37 100,39 C 120,41 137,43 150,45 L 166,18 C 182,34 191,39 200,41 C 222,43 236,45 250,47 L 266,18 C 282,34 290,41 300,49 C 322,47 336,44 348,45 L 364,18 C 380,34 388,43 396,47 C 416,49 430,51 440,53 L 440,140 L 0,140 Z"
                      fill="url(#soleGrad)"
                      fillOpacity="0.06"
                    />

                    {/* Without SoleUp line (gray, declining) */}
                    <path
                      d="M 0,36 C 30,34 82,28 100,33 C 124,38 138,50 150,55 C 165,62 182,68 200,72 C 222,78 237,90 250,98 C 268,108 284,118 300,120 C 322,120 336,114 348,110 C 372,104 410,100 440,98"
                      fill="none"
                      stroke="rgba(157,184,181,0.3)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeDasharray="1200"
                      strokeDashoffset="1200"
                      style={{
                        animation:
                          'su-drawLine 2.2s ease-out 0.3s forwards, su-waveY2 6s ease-in-out 2.5s infinite',
                      }}
                    />

                    {/* With SoleUp line (coral, animated) */}
                    <path
                      d="M 0,36 C 20,37 38,41 52,44 L 68,18 C 82,32 91,37 100,39 C 120,41 137,43 150,45 L 166,18 C 182,34 191,39 200,41 C 222,43 236,45 250,47 L 266,18 C 282,34 290,41 300,49 C 322,47 336,44 348,45 L 364,18 C 380,34 388,43 396,47 C 416,49 430,51 440,53"
                      fill="none"
                      stroke="url(#soleGrad)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="1200"
                      strokeDashoffset="1200"
                      style={{
                        animation:
                          'su-drawLine 2.4s ease-out 0.5s forwards, su-waveY 5s ease-in-out 2.8s infinite',
                      }}
                      filter="url(#glow)"
                    />
                    {/* Glow pulse overlay on SoleUp line */}
                    <path
                      d="M 0,36 C 20,37 38,41 52,44 L 68,18 C 82,32 91,37 100,39 C 120,41 137,43 150,45 L 166,18 C 182,34 191,39 200,41 C 222,43 236,45 250,47 L 266,18 C 282,34 290,41 300,49 C 322,47 336,44 348,45 L 364,18 C 380,34 388,43 396,47 C 416,49 430,51 440,53"
                      fill="none"
                      stroke="url(#soleGrad)"
                      strokeLinecap="round"
                      style={{
                        animation:
                          'su-drawLine 2.4s ease-out 0.5s both, su-chartLinePulse 2.8s ease-in-out 3s infinite',
                      }}
                      filter="url(#glow)"
                    />

                    {/* Exercise dots — static + pulsing ring */}
                    <circle cx="68" cy="18" r="0" fill="#FF8A5B" filter="url(#glow)" style={{ animation: 'su-dotPop 0.4s ease-out 1.1s both' }} />
                    <circle cx="68" cy="18" r="4.5" fill="none" stroke="#FF8A5B" strokeWidth="1.2" style={{ transformBox: 'fill-box', transformOrigin: 'center', animation: 'su-ringPulse 2s ease-out 1.5s infinite', opacity: 0 }} />
                    <circle cx="166" cy="18" r="0" fill="#FF8A5B" filter="url(#glow)" style={{ animation: 'su-dotPop 0.4s ease-out 1.5s both' }} />
                    <circle cx="166" cy="18" r="4.5" fill="none" stroke="#FF8A5B" strokeWidth="1.2" style={{ transformBox: 'fill-box', transformOrigin: 'center', animation: 'su-ringPulse 2s ease-out 1.9s infinite', opacity: 0 }} />
                    <circle cx="266" cy="18" r="0" fill="#FF8A5B" filter="url(#glow)" style={{ animation: 'su-dotPop 0.4s ease-out 1.9s both' }} />
                    <circle cx="266" cy="18" r="4.5" fill="none" stroke="#FF8A5B" strokeWidth="1.2" style={{ transformBox: 'fill-box', transformOrigin: 'center', animation: 'su-ringPulse 2s ease-out 2.3s infinite', opacity: 0 }} />
                    <circle cx="364" cy="18" r="0" fill="#FFC861" filter="url(#glow)" style={{ animation: 'su-dotPop 0.4s ease-out 2.3s both' }} />
                    <circle cx="364" cy="18" r="4.5" fill="none" stroke="#FFC861" strokeWidth="1.2" style={{ transformBox: 'fill-box', transformOrigin: 'center', animation: 'su-ringPulse 2s ease-out 2.7s infinite', opacity: 0 }} />

                    {/* Current-time cursor */}
                    <line x1="198" y1="10" x2="198" y2="135" stroke="rgba(255,200,97,0.35)" strokeWidth="1" strokeDasharray="3 3" style={{ animation: 'su-cursorPulse 2.5s ease-in-out infinite' }} />
                    <circle cx="198" cy="41" r="3.5" fill="#FFC861" style={{ animation: 'su-cursorPulse 2.5s ease-in-out infinite' }} />
                    <text x="202" y="12" fontSize="8" fill="rgba(255,200,97,0.7)" fontFamily="Inter,sans-serif">Now</text>

                    {/* Y-axis labels */}
                    <text x="-4" y="33" fontSize="9" fill="rgba(157,184,181,0.5)" textAnchor="end">High</text>
                    <text x="-4" y="115" fontSize="9" fill="rgba(157,184,181,0.5)" textAnchor="end">Low</text>
                  </svg>

                  {/* X-axis labels */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 8px', marginTop: 4 }}>
                    {['9 AM', '11 AM', '1 PM', '3 PM', '5 PM', '6 PM'].map((t) => (
                      <span key={t} style={{ fontSize: 10, color: '#3D5A5A' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <p style={{ fontSize: 11, color: 'var(--text-low)', lineHeight: 1.6, marginTop: 10 }}>
                  Illustrative model based on self-reported experience. Individual results vary.
                  SoleUp is not a medical device and does not promise personal medical results.
                </p>
              </div>
            </div>
            <div
              className="su-stack-md"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3,1fr)',
                gap: 32,
                paddingTop: 40,
                borderTop: '1px solid var(--border)',
              }}
            >
              {SCIENCE_STATS.map((s) => (
                <div key={s.label}>
                  <CountUp
                    value={s.num}
                    suffix={s.suffix}
                    className="su-display"
                    style={{
                      display: 'block',
                      fontSize: 58,
                      fontWeight: 800,
                      color: 'var(--coral)',
                      lineHeight: 1,
                      marginBottom: 10,
                    }}
                  />
                  <p style={{ fontSize: 14, color: 'var(--text-mid)', lineHeight: 1.55 }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section
        style={{
          padding: '96px clamp(20px,5vw,60px)',
          background: 'var(--bg-deep)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <AuroraBackground />
        <SectionSeam where="top" />
        <SectionSeam where="bottom" />
        <div className="su-container" style={{ position: 'relative', zIndex: 1 }}>
          <Eyebrow>What changes</Eyebrow>
          <h2
            className="su-display"
            style={{
              fontSize: 40,
              fontWeight: 700,
              color: 'var(--text-high)',
              lineHeight: 1.2,
              marginBottom: 56,
              maxWidth: 520,
            }}
          >
            Feel the difference
            <br />
            every afternoon.
          </h2>
          <div
            className="su-stack-md"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }}
          >
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={i * 110} style={benefitCard}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: 'rgba(255,138,91,0.08)',
                    border: '1px solid rgba(255,138,91,0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 18,
                    fontSize: 22,
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      animation: `su-float 3.2s ease-in-out infinite ${i * 0.5}s`,
                    }}
                  >
                    {b.glyph}
                  </span>
                </div>
                <h3
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: 'var(--text-high)',
                    marginBottom: 8,
                  }}
                >
                  {b.title}
                </h3>
                <p style={{ fontSize: 14, color: 'var(--text-mid)', lineHeight: 1.65 }}>{b.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── RETENTION / WORLD (the aquarium is a supporting accent, not the hero) ── */}
      <section
        style={{
          padding: '96px clamp(20px,5vw,60px)',
          background: 'var(--bg-deep)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <AuroraBackground />
        <SectionSeam where="top" />
        <SectionSeam where="bottom" />
        <div
          className="su-container su-cols-2"
          style={{
            display: 'grid',
            gridTemplateColumns: '5fr 4fr',
            gap: 80,
            alignItems: 'center',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div>
            <Eyebrow>Stay consistent</Eyebrow>
            <h2
              className="su-display"
              style={{
                fontSize: 40,
                fontWeight: 700,
                color: 'var(--text-high)',
                lineHeight: 1.2,
                marginBottom: 20,
              }}
            >
              Your aquarium
              <br />
              grows with you.
            </h2>
            <p
              style={{
                fontSize: 17,
                color: 'var(--text-mid)',
                lineHeight: 1.7,
                marginBottom: 36,
                maxWidth: 460,
              }}
            >
              The hardest part of any habit isn&apos;t starting — it&apos;s continuing. SoleUp gives
              you a living reason to come back. Exercise regularly: the water stays clear and new
              fish arrive. Skip too many and the water gets murky. No guilt — just a gentle pull.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {WORLD_POINTS.map((p) => (
                <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      background: 'rgba(255,138,91,0.14)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      color: 'var(--coral)',
                      fontSize: 12,
                    }}
                  >
                    ✓
                  </div>
                  <span style={{ fontSize: 15, color: 'var(--text-high)', fontWeight: 500 }}>
                    {p}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: '100%',
                maxWidth: 420,
                border: '1px solid rgba(45,212,191,0.22)',
                boxShadow: '0 0 70px rgba(45,212,191,0.11),0 24px 64px rgba(0,0,0,0.45)',
                borderRadius: 20,
                overflow: 'hidden',
              }}
            >
              <AquariumWidget clarity={0.85} total={75} mode="clean" size="dashboard" />
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <span style={tag('rgba(255,138,91,0.22)', 'var(--coral)')}>47 exercises done</span>
              <span style={tag('rgba(255,200,97,0.28)', 'var(--sun)')}>3 fish unlocked</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        style={{
          padding: '128px clamp(20px,5vw,60px)',
          background:
            'radial-gradient(ellipse at 50% 45%,rgba(255,138,91,0.07) 0%,var(--bg-deep) 55%)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <AuroraBackground />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/soleup-icon.png"
          alt=""
          aria-hidden
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%,-50%)',
            width: 480,
            height: 480,
            objectFit: 'contain',
            opacity: 0.04,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
        <div style={{ maxWidth: 640, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <h2
            className="su-display"
            style={{
              fontSize: 48,
              fontWeight: 800,
              color: 'var(--text-high)',
              lineHeight: 1.15,
              marginBottom: 20,
            }}
          >
            Your body is ready.
            <br />
            <span style={{ color: 'var(--coral)' }}>Are you?</span>
          </h2>
          <p style={{ fontSize: 18, color: 'var(--text-mid)', lineHeight: 1.65, marginBottom: 44 }}>
            Turn your desk into a wellness habit — one minute at a time.
          </p>
          <div
            style={{
              display: 'flex',
              gap: 16,
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: 24,
            }}
          >
            <Button
              variant="reward"
              href="/login"
              style={{
                fontSize: 16,
                padding: '16px 34px',
                animation: 'su-glowBreath 3s ease-in-out infinite',
              }}
            >
              Get started — it&apos;s free
            </Button>
            <Button
              variant="secondary"
              href="/extension"
              style={{
                borderColor: 'rgba(157,184,181,0.28)',
                color: 'var(--text-mid)',
                fontWeight: 500,
              }}
            >
              Install the extension
            </Button>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-low)' }}>
            Free plan available · No credit card · Works on any website
          </p>
        </div>
      </section>
    </main>
  );
}

/** Soft top/bottom fade so adjacent sections blend instead of a hard line. */
function SectionSeam({ where }: { where: 'top' | 'bottom' }) {
  return (
    <div
      aria-hidden
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        [where]: 0,
        height: 140,
        background:
          where === 'top'
            ? 'linear-gradient(to bottom, var(--bg-deep) 0%, rgba(10,31,43,0.6) 45%, transparent 100%)'
            : 'linear-gradient(to top, var(--bg-deep) 0%, rgba(10,31,43,0.6) 45%, transparent 100%)',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}

const stepCard: React.CSSProperties = {
  background: 'var(--bg-elevated)',
  borderRadius: 20,
  padding: 32,
  border: '1px solid var(--border)',
};
const stepNum: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  background: 'rgba(255,200,97,0.08)',
  border: '1px solid rgba(255,200,97,0.22)',
  borderRadius: 9999,
  padding: '4px 12px',
  fontSize: 12,
  fontWeight: 600,
  color: 'var(--sun)',
  letterSpacing: '0.08em',
};
const benefitCard: React.CSSProperties = {
  background: 'var(--bg-elevated)',
  borderRadius: 18,
  padding: 28,
  border: '1px solid var(--border)',
};
const tag = (border: string, dot: string): React.CSSProperties => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 9,
  background: 'rgba(14,42,46,0.95)',
  borderRadius: 12,
  padding: '10px 16px',
  border: `1px solid ${border}`,
  fontSize: 13,
  fontWeight: 600,
  color: 'var(--text-high)',
  position: 'relative',
});

const HOW_STEPS = [
  {
    title: 'SoleUp taps you',
    body: 'A quiet reminder appears while you work. No alarm, no interruption — just a gentle nudge to take one minute for yourself.',
  },
  {
    title: 'You raise your heels',
    body: '60 seconds of soleus push-ups from your chair. No standing, no sweat, no break from your flow. You barely pause.',
  },
  {
    title: 'You feel the reset',
    body: 'More energy, clearer thinking, less tension in your back. The effect builds with every session.',
  },
];
const SCIENCE_STATS = [
  { num: 1, suffix: '', label: 'unique muscle doing the work' },
  { num: 60, suffix: 's', label: 'per session, from your chair' },
  { num: 0, suffix: '', label: 'extra equipment, standing or sweat' },
];
const BENEFITS = [
  {
    glyph: '⚡',
    title: 'More Energy',
    body: 'Regular movement helps keep your energy steady — especially that afternoon window.',
  },
  {
    glyph: '🎯',
    title: 'Sharper Focus',
    body: 'Movement improves blood flow to the brain. You’ll feel it in afternoon meetings.',
  },
  {
    glyph: '🩸',
    title: 'Better Circulation',
    body: 'Less swelling, better blood flow in your legs. Your body will thank you by 5pm.',
  },
  {
    glyph: '🪑',
    title: 'Less Back Tension',
    body: 'Less tension in your lower back. More comfort in your chair. One minute at a time.',
  },
];
const WORLD_POINTS = [
  'Unlock new fish as you complete exercises',
  'Water clarity reflects your consistency',
  'No punishment for missed days — just a gentle nudge back',
];
