import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FrontendLayout from "@/components/FrontendLayout";
import ServicePageClientLogic from "@/components/public/ServicePageClientLogic";
import StamspolningPipeCanvas from "@/components/public/StamspolningPipeCanvas";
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
      <style
        dangerouslySetInnerHTML={{
          __html: `
            #main-header .nav-links a {
              color: #111111 !important;
            }
            #main-header .nav-links a:hover {
              color: var(--primary-color) !important;
            }
            #main-header #logo-img {
              filter: none !important;
              content: url('/logo.png') !important;
            }
            #main-header .menu-toggle span {
              background-color: #111111 !important;
            }

            .service-hero-grid {
              display: grid;
              grid-template-columns: 1.22fr 0.78fr;
              gap: 3rem;
              align-items: center;
            }
            .service-hero-card {
              background: #ffffff;
              border-radius: 32px;
              padding: 3.5rem 2.5rem;
              box-shadow: 0 20px 40px rgba(0, 0, 0, 0.03);
              z-index: 2;
              position: relative;
              min-width: 0;
            }
            .service-cta-row {
              display: flex;
              flex-wrap: wrap;
              gap: 0.9rem;
              margin-bottom: 1.75rem;
            }
            .service-btn-primary {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 0.55rem;
              border-radius: 8px;
              padding: 1rem 1.75rem;
              background: #0284c7;
              color: #ffffff !important;
              font-weight: 700;
              font-size: 1.05rem;
              text-decoration: none !important;
              border: none;
              box-shadow: 0 8px 20px rgba(2, 132, 199, 0.25);
              transition: background-color 0.2s ease, transform 0.15s ease;
            }
            .service-btn-primary:hover {
              background: #0369a1;
              transform: translateY(-2px);
            }
            .service-btn-secondary {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              border-radius: 8px;
              padding: 1rem 1.5rem;
              background: #ffffff;
              color: #0f172a !important;
              border: 1.5px solid #cbd5e1;
              font-weight: 700;
              font-size: 1.02rem;
              text-decoration: none !important;
              transition: border-color 0.2s ease, background-color 0.2s ease;
            }
            .service-btn-secondary:hover {
              border-color: #0284c7;
              background: #f8fafc;
            }
            .service-trust-row {
              display: flex;
              align-items: center;
              flex-wrap: nowrap !important;
              gap: clamp(0.45rem, 0.78vw, 0.9rem);
              padding-top: 1.25rem;
              border-top: 1px solid #e2e8f0;
              font-size: clamp(0.68rem, 0.76vw, 0.84rem);
              font-weight: 600;
              color: #1e293b;
              white-space: nowrap !important;
              overflow-x: auto;
              scrollbar-width: none;
              -ms-overflow-style: none;
            }
            .service-trust-row::-webkit-scrollbar {
              display: none;
            }
            .service-trust-item {
              display: inline-flex;
              align-items: center;
              gap: 4px;
              flex-shrink: 0;
              white-space: nowrap !important;
            }
            .service-trust-star {
              color: #f59e0b;
              font-size: 0.95em;
            }
            .service-trust-check {
              color: #0284c7;
              font-weight: 800;
            }

            @media (max-width: 900px) {
              .service-hero-grid {
                grid-template-columns: 1fr !important;
                gap: 3.5rem !important;
              }
              .swoosh-hero {
                margin-top: -85px !important;
                padding: 115px 0 60px 0 !important;
              }
              .service-hero-card {
                padding: 2.25rem 1.5rem;
                border-radius: 24px;
              }
              .service-cta-row {
                flex-direction: column;
              }
              .service-btn-primary,
              .service-btn-secondary {
                width: 100%;
                box-sizing: border-box;
              }
            }
          `,
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <ServicePageClientLogic />

      <main id="main-content">
        {/* HERO MED VITT KORT VÄNSTER & RÖRRAM HÖGER */}
        <section
          className="swoosh-hero"
          style={{
            backgroundColor: "#faf8f5",
            padding: "160px 0 100px 0",
            overflow: "hidden",
          }}
        >
          <div
            className="container"
            style={{
              maxWidth: "1400px",
              width: "95%",
              margin: "0 auto",
              padding: "0",
            }}
          >
            <div className="service-hero-grid">
              {/* Vänster: Vitt kort */}
              <div className="service-hero-card">
                <h1
                  style={{
                    fontSize: "clamp(2rem, 3.3vw, 2.9rem)",
                    fontWeight: 800,
                    color: "#0f172a",
                    lineHeight: 1.12,
                    marginBottom: "1.35rem",
                    letterSpacing: "-0.02em",
                    textTransform: "none",
                  }}
                >
                  Stopp i avlopp? Vi kommer akut dygnet runt
                </h1>

                <p
                  style={{
                    fontSize: "1.18rem",
                    color: "#475569",
                    lineHeight: 1.6,
                    marginBottom: "2rem",
                  }}
                >
                  Spolning av stopp i avlopp, rör, toalett, kök och dusch. Snabb utryckning med spolbil i hela Stockholm och Södertälje med omnejd.
                </p>

                <div className="service-cta-row">
                  <a href="tel:+46727222232" className="service-btn-primary">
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
                  <a href="#offert-form" className="service-btn-secondary">
                    Få offert
                  </a>
                </div>

                <div className="service-trust-row" aria-label="Trygghetsgarantier">
                  <span className="service-trust-item">
                    <span className="service-trust-star" aria-hidden="true">★</span>
                    <span>{ratingFormatted}/5 på Google</span>
                  </span>
                  <span className="service-trust-item">
                    <span className="service-trust-check" aria-hidden="true">✓</span>
                    <span>Fasta priser efter ROT</span>
                  </span>
                  <span className="service-trust-item">
                    <span className="service-trust-check" aria-hidden="true">✓</span>
                    <span>Jour dygnet runt</span>
                  </span>
                  <span className="service-trust-item">
                    <span className="service-trust-check" aria-hidden="true">✓</span>
                    <span>20 års materialgaranti på relining</span>
                  </span>
                </div>
              </div>

              {/* Höger: Rund bild med fotorealistisk rörram */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: "560px",
                  aspectRatio: "1/1",
                  margin: "0 auto",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  borderRadius: "50%",
                }}
                className="anim-fade-right"
                data-anim-delay="200"
              >
                <Image
                  src="/valkommen-opt.jpeg"
                  alt="NordX Relining jourbil för akut stopp i avlopp"
                  fill
                  sizes="(max-width: 900px) 90vw, 560px"
                  style={{ objectFit: "cover", zIndex: 1 }}
                  priority
                />
                <img
                  src="/pipe_frame.png"
                  alt="Rörram"
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    zIndex: 2,
                    mixBlendMode: "multiply",
                    pointerEvents: "none",
                    transform: "scale(1.25)",
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* TJÄNSTESEKTIONS-LAYOUT MED DYNAMISK RÖR- OCH SPOLANIMATION */}
        <section
          className="service-page-content"
          id="stamspolning-content"
          style={{
            padding: "100px 0",
            background: "#ffffff",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <StamspolningPipeCanvas />

          <div
            className="container layout-wrapper"
            style={{
              maxWidth: "1400px",
              width: "95%",
              margin: "0 auto",
              position: "relative",
              zIndex: 2,
            }}
          >
            {/* Övre textblock */}
            <div
              className="intro-text-block"
              id="intro-text"
              style={{
                maxWidth: "650px",
                marginRight: "auto",
                marginLeft: "0",
                marginBottom: "6rem",
              }}
            >
              <h2
                style={{
                  fontSize: "2.5rem",
                  marginBottom: "1.5rem",
                  color: "#0f172a",
                  textTransform: "none",
                }}
                className="anim-fade-left"
              >
                Vanliga stopp vi löser med spolbil
              </h2>
              <p
                style={{
                  fontSize: "1.125rem",
                  lineHeight: 1.8,
                  marginBottom: "1.5rem",
                }}
                className="anim-fade-right"
              >
                Ett akut stopp i avloppet riskerar snabbt att leda till översvämning och kostsamma fuktskador. Vår avloppsjour är bemannad dygnet runt under årets alla dagar för att rycka ut med komplett spolbilsutrustning i Stockholm syd, Huddinge, Södertälje, Nykvarn, Trosa, Täby, Vallentuna och övriga länet.
              </p>

              <h3
                style={{
                  fontSize: "1.75rem",
                  marginBottom: "1rem",
                  color: "#0f172a",
                  marginTop: "2.5rem",
                  textTransform: "none",
                }}
                className="anim-fade-up"
              >
                Kök, toalett, dusch och golvbrunn
              </h3>
              <p
                style={{
                  fontSize: "1.125rem",
                  lineHeight: 1.8,
                  marginBottom: "1.5rem",
                }}
                className="anim-fade-right"
              >
                Vi åtgärdar akuta stopp i köksavlopp där matfett och beläggningar täppt igen rören, översvämmade toaletter samt stående vatten i dusch och golvbrunn. Med hetvatten under anpassat tryck löser vi upp proppen skonsamt på djupet utan kemikalier som skadar rören.
              </p>

              <h3
                style={{
                  fontSize: "1.75rem",
                  marginBottom: "1rem",
                  color: "#0f172a",
                  marginTop: "2.5rem",
                  textTransform: "none",
                }}
                className="anim-fade-up"
              >
                Stamledning och återkommande stopp
              </h3>
              <p
                style={{
                  fontSize: "1.125rem",
                  lineHeight: 1.8,
                  marginBottom: "2rem",
                }}
                className="anim-fade-right"
              >
                Om flera avlopp påverkas samtidigt sitter stoppet ofta längre ner i husets huvudstam eller i markledningen ut mot gatan. Har du återkommande stopp har våra tekniker alltid kamera med sig i bilen för att{" "}
                <Link href="/rorinspektion" style={{ color: "#0284c7", fontWeight: 700, textDecoration: "underline" }}>
                  filma rören
                </Link>{" "}
                och ta reda på om stoppet orsakas av rötter, sprickor eller sättningar som kan åtgärdas smidigt med{" "}
                <Link href="/relining" style={{ color: "#0284c7", fontWeight: 700, textDecoration: "underline" }}>
                  relining
                </Link>
                .
              </p>
            </div>

            {/* Nedre stegblock */}
            <div
              className="steps-text-block"
              id="steg-for-steg-heading"
              style={{
                maxWidth: "650px",
                marginRight: "auto",
                marginLeft: "0",
                marginBottom: "2rem",
              }}
            >
              <h3
                style={{
                  fontSize: "2rem",
                  marginBottom: "1.5rem",
                  color: "#0f172a",
                  paddingTop: "2rem",
                  borderTop: "1px solid #e2e8f0",
                  textTransform: "none",
                }}
                className="anim-fade-up"
              >
                Så går det till, steg för steg
              </h3>
              <p
                style={{
                  fontSize: "1.125rem",
                  lineHeight: 1.8,
                  marginBottom: "2.5rem",
                }}
                className="anim-fade-up"
              >
                När avloppet står stilla behöver insatsen vara snabb, trygg och tydlig från första samtalet.
              </p>

              <div
                className="process-steps-container premium-steps"
                style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
              >
                <div
                  className="premium-step-card anim-fade-up"
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    background: "#ffffff",
                    border: "1px solid #f1f5f9",
                    borderRadius: "16px",
                    padding: "2rem",
                    boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)",
                  }}
                >
                  <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#0284c7", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "0.5rem" }}>
                    Steg 1
                  </div>
                  <h4 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "0.5rem", color: "#0f172a", textTransform: "none" }}>
                    Du ringer vår jour
                  </h4>
                  <p style={{ lineHeight: 1.7, color: "#475569", margin: 0, fontSize: "1.05rem" }}>
                    Ring 072-722 22 32 när som helst på dygnet. Du får prata direkt med oss, beskriver kort vad som har hänt och får tydligt besked om pris och beräknad ankomsttid.
                  </p>
                </div>

                <div
                  className="premium-step-card anim-fade-up"
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    background: "#ffffff",
                    border: "1px solid #f1f5f9",
                    borderRadius: "16px",
                    padding: "2rem",
                    boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)",
                  }}
                >
                  <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#0284c7", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "0.5rem" }}>
                    Steg 2
                  </div>
                  <h4 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "0.5rem", color: "#0f172a", textTransform: "none" }}>
                    Vi kommer ut med spolbil
                  </h4>
                  <p style={{ lineHeight: 1.7, color: "#475569", margin: 0, fontSize: "1.05rem" }}>
                    Vår jourtekniker rycker ut med spolbil anpassad för både villor, radhus, bostadsrättsföreningar och kommersiella fastigheter.
                  </p>
                </div>

                <div
                  className="premium-step-card anim-fade-up"
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    background: "#ffffff",
                    border: "1px solid #f1f5f9",
                    borderRadius: "16px",
                    padding: "2rem",
                    boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)",
                  }}
                >
                  <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#0284c7", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "0.5rem" }}>
                    Steg 3
                  </div>
                  <h4 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "0.5rem", color: "#0f172a", textTransform: "none" }}>
                    Stoppet åtgärdas och rören kan filmas
                  </h4>
                  <p style={{ lineHeight: 1.7, color: "#475569", margin: 0, fontSize: "1.05rem" }}>
                    Vi spolar rent avloppet med hetvatten, kontrollerar att flödet är fullt återställt och kan vid behov filma rören direkt på plats för att hitta grundorsaken.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRISER */}
        <section
          style={{
            background: "#faf8f5",
            padding: "80px 0",
            position: "relative",
            zIndex: 2,
          }}
          aria-labelledby="akut-priser-heading"
        >
          <div style={{ maxWidth: "min(1400px, 94vw)", margin: "0 auto", padding: "0 1rem" }}>
            <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 3.5rem" }}>
              <h2
                id="akut-priser-heading"
                style={{
                  fontSize: "clamp(1.85rem, 3.5vw, 2.5rem)",
                  fontWeight: 800,
                  color: "#0f172a",
                  marginBottom: "0.85rem",
                  textTransform: "none",
                }}
              >
                Priser för privatpersoner
              </h2>
              <p style={{ color: "#64748b", fontSize: "1.1rem", lineHeight: 1.6, margin: 0 }}>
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

        {/* KORT FORMULÄR */}
        <section
          id="offert-form"
          style={{
            background: "#ffffff",
            padding: "80px 0",
            scrollMarginTop: "95px",
            position: "relative",
            zIndex: 2,
          }}
          aria-label="Begär offert eller uppringning"
        >
          <div style={{ maxWidth: "min(1280px, 92vw)", margin: "0 auto" }}>
            <QuickLeadForm
              formType="akut"
              heading="Vill du bli uppringd eller få offert?"
              subheading="Lämna namn, telefonnummer och ort så återkommer vi snabbt. Är ärendet brådskande rekommenderar vi att du ringer jouren direkt."
              submitLabel="Skicka förfrågan"
            />
          </div>
        </section>

        {/* FAQ */}
        <section
          style={{
            background: "#faf8f5",
            padding: "80px 0",
            position: "relative",
            zIndex: 2,
          }}
          aria-labelledby="akut-faq-heading"
        >
          <div style={{ maxWidth: "860px", width: "92vw", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <h2
                id="akut-faq-heading"
                style={{
                  fontSize: "clamp(1.85rem, 3.5vw, 2.4rem)",
                  fontWeight: 800,
                  color: "#0f172a",
                  marginBottom: "0.75rem",
                  textTransform: "none",
                }}
              >
                Vanliga frågor om akut stopp i avlopp
              </h2>
              <p style={{ color: "#475569", fontSize: "1.08rem", margin: 0 }}>
                Här hittar du snabba svar om utryckningstid, priser, ROT-avdrag och jour.
              </p>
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

        {/* AVSLUTANDE CTA (SAMMA SOM ÖVRIGA TJÄNSTESIDOR) */}
        <section
          className="bottom-service-cta"
          style={{
            background: "#0284c7",
            color: "#ffffff",
            padding: "80px 20px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
            marginTop: 0,
            width: "100vw",
            marginLeft: "calc(-50vw + 50%)",
            boxSizing: "border-box",
            zIndex: 2,
          }}
        >
          <style
            dangerouslySetInnerHTML={{
              __html: `
                .bottom-service-cta h2, .bottom-service-cta p {
                  text-transform: none !important;
                }
                .bottom-service-cta p {
                  font-weight: 400 !important;
                }
                .bottom-service-cta .cta-btn-header-match {
                  background: #ffffff !important;
                  color: #000000 !important;
                  border: 1px solid #ffffff !important;
                  border-radius: 6px !important;
                  padding: 0.75rem 1.75rem !important;
                  font-weight: 600 !important;
                  font-size: 1rem !important;
                  transition: all 0.3s ease !important;
                  text-decoration: none;
                  display: inline-block;
                  text-transform: none !important;
                  box-shadow: none !important;
                  transform: none !important;
                }
                .bottom-service-cta .cta-btn-header-match:hover {
                  background: #ffffff !important;
                  color: #000000 !important;
                  border: 1px solid #ffffff !important;
                  box-shadow: 0 4px 15px rgba(0,0,0,0.1) !important;
                  transform: translateY(-4px) !important;
                }
                @media (max-width: 768px) {
                  .cta-heading { white-space: normal !important; }
                  .cta-buttons { flex-wrap: nowrap !important; gap: 0.8rem !important; width: 100%; }
                  .cta-buttons .cta-btn-header-match { padding: 14px 10px !important; flex: 1; text-align: center; justify-content: center; width: 100%; box-sizing: border-box; white-space: nowrap !important; font-size: 1.05rem !important; }
                }
              `,
            }}
          />
          <div style={{ position: "absolute", top: "-50%", left: "-10%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 70%)", borderRadius: "50%", pointerEvents: "none" }}></div>
          <div style={{ position: "absolute", bottom: "-50%", right: "-10%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 70%)", borderRadius: "50%", pointerEvents: "none" }}></div>

          <div className="container" style={{ maxWidth: "900px", margin: "0 auto", position: "relative", zIndex: 2 }}>
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                fontWeight: 800,
                marginBottom: "1rem",
                color: "#ffffff",
                lineHeight: 1.2,
              }}
              className="cta-heading anim-mask-text"
            >
              <span className="anim-mask-inner">Behöver du akut hjälp med avloppet nu?</span>
            </h2>
            <p
              style={{
                fontSize: "1.15rem",
                lineHeight: 1.6,
                marginBottom: "2.5rem",
                opacity: 0.9,
              }}
              className="anim-fade-up"
            >
              Våra jourtekniker svarar dygnet runt och rycker ut med spolbil för att lösa stoppet snabbt och tryggt.
            </p>
            <div
              className="cta-buttons"
              style={{
                display: "flex",
                gap: "1rem",
                justifyContent: "center",
                flexWrap: "nowrap",
                alignItems: "center",
              }}
            >
              <a href="#offert-form" className="cta-btn-header-match anim-fade-up" data-anim-delay="250">
                Få offert
              </a>
              <a href="tel:+46727222232" className="cta-btn-header-match anim-fade-up" data-anim-delay="250">
                Ring: 072-722 22 32
              </a>
            </div>
          </div>
        </section>
      </main>
    </FrontendLayout>
  );
}
