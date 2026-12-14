import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FrontendLayout from "@/components/FrontendLayout";
import PricePlanCard, { FALLBACK_PRIVATE_PLANS } from "@/components/public/PricePlanCard";
import QuickLeadForm from "@/components/public/QuickLeadForm";
import FAQAccordionClient from "@/components/public/FAQAccordionClient";
import { getPublicPricePlans } from "@/lib/data";
import { getGoogleReviews } from "@/lib/google-reviews";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Akut stopp i avlopp? Jour dygnet runt | NordX Relining",
  description:
    "Stopp i avloppet? Vi rycker ut snabbt med spolbil dygnet runt i södra Stockholm, Södertälje, Huddinge, Trosa och Täby. Fasta priser efter ROT. Ring 072-722 22 32.",
  alternates: {
    canonical: "https://www.nordxrelining.se/akut-stopp-i-avlopp",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const AKUT_FAQS = [
  {
    question: "Hur snabbt kan ni komma?",
    answer:
      "Vid akuta stopp prioriterar vi alltid snabb utryckning och skickar närmaste lediga spolbil. När du ringer vår jour på 072-722 22 32 får du direkt besked om beräknad ankomsttid utifrån var du bor.",
  },
  {
    question: "Vad kostar det att spola ett stopp?",
    answer:
      "För privatpersoner kostar avloppsrensning vid stopp i avlopp 2 499 kr per timme efter ROT-avdrag, inklusive bilavgift och framkörning inom 20 km. Vid utryckning på jourtid, högre våningsplan eller längre körsträcka tillkommer tillägg som vi alltid informerar tydligt om på förhand.",
  },
  {
    question: "Jobbar ni kvällar och helger?",
    answer:
      "Ja, vår avloppsjour är öppen dygnet runt under årets alla dagar. Du får svar direkt även på kvällar, nätter, helger och röda dagar.",
  },
  {
    question: "Kan ni filma rören efteråt?",
    answer:
      "Ja, våra tekniker har kamerautrustning med sig och kan genomföra en rörinspektion när stoppet är borta. Då ser vi direkt om stoppet berodde på fettbeläggningar, rötter, sättningar eller sprickor i röret.",
  },
  {
    question: "Gäller ROT-avdrag?",
    answer:
      "Ja, rörspolning och avloppsrensning i din bostad berättigar till ROT-avdrag på arbetskostnaden om du uppfyller Skatteverkets villkor. Vi drar av ROT direkt på fakturan och sköter ansökan åt dig.",
  },
];

const AREAS_SERVED = [
  "Stockholm syd",
  "Huddinge",
  "Södertälje",
  "Nykvarn",
  "Trosa",
  "Täby",
  "Vallentuna",
];

export default async function AkutStoppPage() {
  const [plans, googleData] = await Promise.all([
    getPublicPricePlans(),
    getGoogleReviews(),
  ]);

  const dbPrivatePlans = plans.filter(
    (p: any) =>
      p.category?.toLowerCase() === "privatpersoner" ||
      p.category?.toLowerCase() === "privat"
  );
  const privatePlans =
    dbPrivatePlans.length > 0 ? dbPrivatePlans : FALLBACK_PRIVATE_PLANS;

  const ratingValue = Number(googleData?.rating || 4.9);
  const ratingFormatted = ratingValue.toFixed(1).replace(".", ",");

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: AKUT_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: "NordX Relining",
    url: "https://www.nordxrelining.se/akut-stopp-i-avlopp",
    logo: "https://www.nordxrelining.se/logo.png",
    image: "https://www.nordxrelining.se/valkommen-opt.jpeg",
    description:
      "Akut avloppsjour och högtrycksspolning med spolbil dygnet runt i Stockholm och Södertälje.",
    telephone: "+46727222232",
    email: "info@nordxrelining.se",
    openingHours: "Mo-Su 00:00-23:59",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Skogsgatan 3b",
      postalCode: "152 44",
      addressLocality: "Södertälje",
      addressCountry: "SE",
    },
    areaServed: AREAS_SERVED.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
  };

  return (
    <FrontendLayout>
      <style dangerouslySetInnerHTML={{ __html: `
        #main-header .nav-links a {
          color: #111111 !important;
        }
        #main-header .nav-links a:hover {
          color: #0284c7 !important;
        }
        #main-header #logo-img {
          filter: none !important;
        }
        #main-header .menu-toggle span {
          background-color: #111111 !important;
        }

        .lp-hero {
          background: #faf8f5;
          padding: 130px 0 72px;
        }
        .lp-container {
          max-width: min(1280px, 92vw);
          margin: 0 auto;
        }
        .lp-hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 3rem;
          align-items: center;
        }
        .lp-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #fee2e2;
          color: #991b1b;
          font-weight: 700;
          font-size: 0.85rem;
          padding: 6px 14px;
          border-radius: 999px;
          margin-bottom: 1.1rem;
        }
        .lp-badge-dot {
          width: 8px;
          height: 8px;
          background: #dc2626;
          border-radius: 50%;
          box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.2);
        }
        .lp-h1 {
          font-size: clamp(2rem, 4.2vw, 3.25rem);
          font-weight: 800;
          color: #0f172a;
          line-height: 1.12;
          letter-spacing: -0.02em;
          margin: 0 0 1.1rem 0;
          text-transform: none !important;
        }
        .lp-sub {
          font-size: clamp(1.05rem, 2vw, 1.22rem);
          color: #334155;
          line-height: 1.55;
          margin: 0 0 1.75rem 0;
          max-width: 620px;
        }
        .lp-cta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.9rem;
          margin-bottom: 1.75rem;
        }
        .lp-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: #0284c7;
          color: #ffffff !important;
          font-weight: 700;
          font-size: 1.08rem;
          padding: 16px 26px;
          border-radius: 10px;
          text-decoration: none !important;
          box-shadow: 0 8px 20px rgba(2, 132, 199, 0.28);
          transition: background-color 0.2s ease, transform 0.15s ease;
        }
        .lp-btn-primary:hover {
          background: #0369a1;
          transform: translateY(-2px);
        }
        .lp-btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #ffffff;
          color: #0f172a !important;
          border: 2px solid #cbd5e1;
          font-weight: 700;
          font-size: 1.05rem;
          padding: 14px 24px;
          border-radius: 10px;
          text-decoration: none !important;
          transition: border-color 0.2s ease, background-color 0.2s ease;
        }
        .lp-btn-secondary:hover {
          border-color: #0284c7;
          background: #f8fafc;
        }
        .lp-trust-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem 1.25rem;
          padding-top: 1rem;
          border-top: 1px solid #e2e8f0;
          font-size: 0.94rem;
          font-weight: 600;
          color: #1e293b;
        }
        .lp-trust-item {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .lp-trust-star {
          color: #f59e0b;
          font-size: 1.05rem;
        }
        .lp-trust-check {
          color: #0284c7;
          font-weight: 800;
        }
        .lp-hero-image-wrap {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 20px 45px rgba(15, 23, 42, 0.1);
          aspect-ratio: 4 / 3;
          background: #e2e8f0;
        }

        .lp-section {
          padding: 72px 0;
        }
        .lp-section-header {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 3rem;
        }
        .lp-section-header h2 {
          font-size: clamp(1.75rem, 3.2vw, 2.4rem);
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 0.75rem 0;
          line-height: 1.2;
          text-transform: none !important;
        }
        .lp-section-header p {
          font-size: 1.08rem;
          color: #475569;
          line-height: 1.6;
          margin: 0;
        }

        .lp-steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }
        .lp-step-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          padding: 2rem 1.75rem;
          box-shadow: 0 10px 25px rgba(15, 23, 42, 0.04);
        }
        .lp-step-num {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: #e0f2fe;
          color: #0284c7;
          font-weight: 800;
          font-size: 1.1rem;
          margin-bottom: 1rem;
        }
        .lp-step-card h3 {
          font-size: 1.25rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0 0 0.6rem 0;
          text-transform: none !important;
        }
        .lp-step-card p {
          color: #475569;
          font-size: 1rem;
          line-height: 1.6;
          margin: 0;
        }

        .lp-problems-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.25rem;
        }
        .lp-problem-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 18px;
          padding: 1.6rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .lp-problem-card h3 {
          font-size: 1.15rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 8px;
          text-transform: none !important;
        }
        .lp-problem-card p {
          color: #475569;
          font-size: 0.96rem;
          line-height: 1.55;
          margin: 0;
        }

        .lp-areas-box {
          background: #0284c7;
          color: #ffffff;
          border-radius: 24px;
          padding: 3rem 2rem;
          text-align: center;
        }
        .lp-areas-box h2 {
          font-size: clamp(1.65rem, 3vw, 2.25rem);
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 0.75rem 0;
          text-transform: none !important;
        }
        .lp-areas-box p {
          color: rgba(255, 255, 255, 0.92);
          font-size: 1.05rem;
          max-width: 640px;
          margin: 0 auto 1.75rem;
          line-height: 1.6;
        }
        .lp-area-pills {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.65rem;
        }
        .lp-area-pill {
          background: rgba(255, 255, 255, 0.16);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: #ffffff;
          font-weight: 600;
          font-size: 0.95rem;
          padding: 8px 18px;
          border-radius: 999px;
        }

        @media (max-width: 900px) {
          .lp-hero {
            margin-top: -85px;
            padding: 102px 0 44px;
          }
          .lp-hero-grid {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }
          .lp-cta-row {
            flex-direction: column;
          }
          .lp-btn-primary,
          .lp-btn-secondary {
            width: 100%;
            box-sizing: border-box;
          }
          .lp-steps-grid {
            grid-template-columns: 1fr;
          }
          .lp-section {
            padding: 52px 0;
          }
        }
      ` }} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <main id="main-content">
        {/* HERO ABOVE THE FOLD */}
        <section className="lp-hero" aria-labelledby="akut-hero-heading">
          <div className="lp-container">
            <div className="lp-hero-grid">
              <div>
                <div className="lp-badge">
                  <span className="lp-badge-dot" aria-hidden="true"></span>
                  <span>Avloppsjour öppen dygnet runt</span>
                </div>

                <h1 id="akut-hero-heading" className="lp-h1">
                  Stopp i avlopp? Vi kommer akut dygnet runt
                </h1>

                <p className="lp-sub">
                  Spolning av stopp i avlopp, rör, toalett, kök och dusch. Snabb utryckning med spolbil.
                </p>

                <div className="lp-cta-row">
                  <a href="tel:+46727222232" className="lp-btn-primary">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>Ring jouren: 072-722 22 32</span>
                  </a>
                  <a href="#offert-form" className="lp-btn-secondary">
                    Få offert
                  </a>
                </div>

                <div className="lp-trust-row" aria-label="Trygghetsgarantier">
                  <span className="lp-trust-item">
                    <span className="lp-trust-star" aria-hidden="true">★</span>
                    <span>{ratingFormatted}/5 på Google</span>
                  </span>
                  <span className="lp-trust-item">
                    <span className="lp-trust-check" aria-hidden="true">✓</span>
                    <span>Fasta priser efter ROT</span>
                  </span>
                  <span className="lp-trust-item">
                    <span className="lp-trust-check" aria-hidden="true">✓</span>
                    <span>Jour dygnet runt</span>
                  </span>
                  <span className="lp-trust-item">
                    <span className="lp-trust-check" aria-hidden="true">✓</span>
                    <span>20 års materialgaranti på relining</span>
                  </span>
                </div>
              </div>

              <div className="lp-hero-image-wrap">
                <Image
                  src="/valkommen-opt.jpeg"
                  alt="NordX Relining servicebil redo för akut utryckning"
                  fill
                  sizes="(max-width: 900px) 92vw, 520px"
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* 1. SÅ GÅR DET TILL */}
        <section className="lp-section" style={{ background: "#ffffff" }} aria-labelledby="sa-gar-det-till-heading">
          <div className="lp-container">
            <div className="lp-section-header">
              <h2 id="sa-gar-det-till-heading">Så går det till</h2>
              <p>
                När avloppet står stilla behöver det gå snabbt och rätt till från första samtalet.
              </p>
            </div>

            <div className="lp-steps-grid">
              <div className="lp-step-card">
                <div className="lp-step-num">1</div>
                <h3>Du ringer vår jour</h3>
                <p>
                  Ring 072-722 22 32 dygnet runt. Du får prata direkt med oss, beskriver kort problemet och får tydligt besked om pris och ankomsttid.
                </p>
              </div>

              <div className="lp-step-card">
                <div className="lp-step-num">2</div>
                <h3>Vi kommer ut med spolbil</h3>
                <p>
                  Vår tekniker rycker ut med komplett spolbilsutrustning anpassad för både villor, radhus, bostadsrättsföreningar och lokaler.
                </p>
              </div>

              <div className="lp-step-card">
                <div className="lp-step-num">3</div>
                <h3>Stoppet åtgärdas och rören kan filmas</h3>
                <p>
                  Vi spolar rent rören skonsamt med hetvatten och högt tryck. Vid behov kan vi filma rören direkt på plats för att hitta orsaken till stoppet.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. VANLIGA STOPP VI LÖSER */}
        <section className="lp-section" style={{ background: "#faf8f5" }} aria-labelledby="vanliga-stopp-heading">
          <div className="lp-container">
            <div className="lp-section-header">
              <h2 id="vanliga-stopp-heading">Vanliga stopp vi löser</h2>
              <p>
                Vi åtgärdar alla typer av avloppsstopp utan skadliga kemikalier som sliter på rören.
              </p>
            </div>

            <div className="lp-problems-grid">
              <div className="lp-problem-card">
                <h3>
                  <span className="lp-trust-check" aria-hidden="true">✓</span>
                  <span>Avlopp i kök</span>
                </h3>
                <p>
                  Matfett, kaffesump och diskmedelsrester som har byggt upp en propp i köksavloppet spolas bort med hetvatten.
                </p>
              </div>

              <div className="lp-problem-card">
                <h3>
                  <span className="lp-trust-check" aria-hidden="true">✓</span>
                  <span>Stopp i toalett</span>
                </h3>
                <p>
                  När toaletten stiger eller inte spolar undan löser vi blockeringen snabbt och kontrollerar att flödet är helt fritt.
                </p>
              </div>

              <div className="lp-problem-card">
                <h3>
                  <span className="lp-trust-check" aria-hidden="true">✓</span>
                  <span>Dusch och golvbrunn</span>
                </h3>
                <p>
                  Stående vatten på badrumsgolvet beror ofta på hår och tvålrester längre in i stickledningen som behöver högtrycksspolas.
                </p>
              </div>

              <div className="lp-problem-card">
                <h3>
                  <span className="lp-trust-check" aria-hidden="true">✓</span>
                  <span>Stopp i rör och stamledning</span>
                </h3>
                <p>
                  Om flera avlopp bubblar eller svämmar över samtidigt sitter stoppet ofta i huvudstammen eller bottenledningen ut mot gatan.
                </p>
              </div>

              <div className="lp-problem-card">
                <h3>
                  <span className="lp-trust-check" aria-hidden="true">✓</span>
                  <span>Återkommande stopp</span>
                </h3>
                <p>
                  Kommer stoppet tillbaka? Vi spolar rören helt rena i full dimension och erbjuder kamerainspektion för att se om ett rör är skadat.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PRISER */}
        <section className="lp-section" style={{ background: "#ffffff" }} aria-labelledby="akut-priser-heading">
          <div className="lp-container">
            <div className="lp-section-header">
              <h2 id="akut-priser-heading">Priser för privatpersoner</h2>
              <p>
                Våra fasta och transparenta priser för dig som privatkund är alltid inklusive moms. Kontakta oss för bokning eller vid akuta ärenden.
              </p>
            </div>

            <div
              className="pricing-grid anim-stagger-parent w-full grid grid-cols-1 md:grid-cols-3 gap-12 justify-center"
              style={{ maxWidth: "min(1400px, 94vw)", width: "100%", margin: "0 auto" }}
            >
              {privatePlans.map((plan: any, idx: number) => (
                <PricePlanCard key={plan.id || idx} plan={plan} />
              ))}
            </div>

            <p style={{ textAlign: "center", marginTop: "2.25rem", color: "#475569", fontSize: "0.98rem" }}>
              Representerar du en bostadsrättsförening eller ett företag?{" "}
              <Link href="/priser" style={{ color: "#0284c7", fontWeight: 700, textDecoration: "none" }}>
                Se våra företagspriser här
              </Link>
              .
            </p>
          </div>
        </section>

        {/* 4. OMRÅDEN VI TÄCKER */}
        <section className="lp-section" style={{ background: "#faf8f5" }} aria-labelledby="omraden-heading">
          <div className="lp-container">
            <div className="lp-areas-box">
              <h2 id="omraden-heading">Snabb utryckning i ditt område</h2>
              <p>
                Med utgångspunkt i Södertälje och Stockholmsområdet är vi snabbt på plats i hela södra och norra Storstockholm samt Sörmland.
              </p>
              <div className="lp-area-pills">
                {AREAS_SERVED.map((area) => (
                  <span key={area} className="lp-area-pill">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. KORT KONTAKTFORMULÄR */}
        <section id="offert-form" className="lp-section" style={{ background: "#ffffff", scrollMarginTop: "95px" }} aria-label="Begär offert eller uppringning">
          <div className="lp-container">
            <QuickLeadForm
              formType="akut"
              heading="Vill du bli uppringd eller få offert?"
              subheading="Lämna namn, telefonnummer och ort så återkommer vi snabbt. Är ärendet brådskande rekommenderar vi att du ringer jouren direkt."
              submitLabel="Skicka förfrågan"
            />
          </div>
        </section>

        {/* 6. FAQ */}
        <section className="lp-section" style={{ background: "#f8fafc" }} aria-labelledby="akut-faq-heading">
          <div className="lp-container" style={{ maxWidth: "860px" }}>
            <div className="lp-section-header">
              <h2 id="akut-faq-heading">Vanliga frågor om akut stopp i avlopp</h2>
              <p>Här hittar du snabba svar om utryckningstid, priser, ROT-avdrag och jour.</p>
            </div>

            <div className="nordx-faq-list" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {AKUT_FAQS.map((faq, idx) => (
                <FAQAccordionClient
                  key={faq.question}
                  question={faq.question}
                  answer={faq.answer}
                  waveClass={`wave-${(idx % 3) + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 7. FINAL CTA BAND */}
        <section
          className="bottom-service-cta"
          style={{
            background: "#0284c7",
            color: "#ffffff",
            padding: "76px 20px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ maxWidth: "820px", margin: "0 auto", position: "relative", zIndex: 2 }}>
            <h2
              style={{
                fontSize: "clamp(1.65rem, 3.2vw, 2.45rem)",
                fontWeight: 800,
                marginBottom: "1rem",
                color: "#ffffff",
                lineHeight: 1.2,
                textTransform: "none",
              }}
            >
              Behöver du akut hjälp med avloppet nu?
            </h2>
            <p
              style={{
                fontSize: "1.12rem",
                lineHeight: 1.6,
                marginBottom: "2rem",
                color: "rgba(255, 255, 255, 0.94)",
              }}
            >
              Våra jourtekniker svarar dygnet runt och rycker ut med spolbil för att lösa stoppet snabbt och tryggt.
            </p>
            <a
              href="tel:+46727222232"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                background: "#ffffff",
                color: "#0f172a",
                fontWeight: 800,
                fontSize: "1.12rem",
                padding: "16px 30px",
                borderRadius: "10px",
                textDecoration: "none",
                boxShadow: "0 10px 25px rgba(0, 0, 0, 0.14)",
              }}
            >
              <span>Ring jouren: 072-722 22 32</span>
            </a>
          </div>
        </section>
      </main>
    </FrontendLayout>
  );
}
