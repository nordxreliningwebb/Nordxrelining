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
  title: "Rörspolning & avloppsspolning med spolbil | NordX Relining",
  description:
    "Professionell rörspolning och avloppsspolning med spolbil i södra Stockholm, Södertälje, Huddinge, Trosa och Täby. Vi löser stopp och rörproblem till fasta priser efter ROT. Ring 072-722 22 32.",
  alternates: {
    canonical: "https://www.nordxrelining.se/rorspolning",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const RORSPOLNING_FAQS = [
  {
    question: "Vad kostar det att spola rör med spolbil?",
    answer:
      "För privatpersoner kostar avloppsspolning vid stopp 2 499 kr per timme efter ROT-avdrag inklusive bilavgift och framkörning inom 20 km. Vill du spola igenom hela husets avloppssystem erbjuder vi komplett villaspolning för 4 499 kr efter ROT-avdrag inklusive framkörning upp till 35 km.",
  },
  {
    question: "Är högtrycksspolning skonsamt för äldre avloppsrör?",
    answer:
      "Ja, våra tekniker anpassar alltid vattentryck, flöde och munstycke efter rörens material, ålder och dimension. Vi använder enbart rent hetvatten utan frätande kemikalier, vilket är skonsamt för både gjutjärnsrör och plaströr.",
  },
  {
    question: "Hur ofta bör man spola rören i en villa?",
    answer:
      "Ett bra riktvärde för en villa eller ett radhus är att göra en underhållande rörspolning ungefär vart femte år, eller tidigare om du märker långsam avrinning, dålig lukt eller kluckande ljud från avloppen.",
  },
  {
    question: "Kan ni även filma avloppet i samband med rörspolning?",
    answer:
      "Ja, när rören är renspolade kan vi gå in med rörkamera för att kontrollera skicket på ledningarna. Det är särskilt värdefullt om du har återkommande rörproblem eller vill veta om rören har sprickor, rötter eller sättningar.",
  },
  {
    question: "Gäller ROT-avdrag för rörspolning?",
    answer:
      "Ja, arbetskostnaden för rörspolning och avloppsspolning i din bostad ger rätt till ROT-avdrag enligt Skatteverkets regler. Vi drar av beloppet direkt på fakturan.",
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

export default async function RorspolningPage() {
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
    mainEntity: RORSPOLNING_FAQS.map((item) => ({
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
    url: "https://www.nordxrelining.se/rorspolning",
    logo: "https://www.nordxrelining.se/logo.png",
    image: "https://www.nordxrelining.se/rorspolning-opt.jpeg",
    description:
      "Rörspolning och högtrycksspolning av avlopp med spolbil för villa, radhus, BRF och företag i Stockholm och Södertälje.",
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
        {/* HERO MED VIT KORTVÄNSTER & RÖRRAM HÖGER */}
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
                  Rörspolning med spolbil, vi löser stopp och rörproblem
                </h1>

                <p
                  style={{
                    fontSize: "1.18rem",
                    color: "#475569",
                    lineHeight: 1.6,
                    marginBottom: "2rem",
                  }}
                >
                  Effektiv avloppsspolning för villa, radhus, BRF och företag. Vi spolar rören rena på djupet med hetvatten, tar bort stopp och förebygger kostsamma vattenskador.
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
                    <span>Ring oss: 072-722 22 32</span>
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
                  src="/rorspolning-opt.jpeg"
                  alt="Professionell rörspolning med spolbil av NordX Relining"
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
                Vad är rörspolning och avloppsspolning?
              </h2>
              <p
                style={{
                  fontSize: "1.125rem",
                  lineHeight: 1.8,
                  marginBottom: "1.5rem",
                }}
                className="anim-fade-right"
              >
                Rörspolning innebär att avloppsledningarna rengörs invändigt från fett, tvålrester, hår, kalk och slam som byggs upp längs rörväggarna över tid. När beläggningarna tjocknar krymper rörets fria diameter, vilket leder till dålig avrinning, lukt och till slut akuta stopp. Till skillnad från propplösare eller enkla rensband som bara gör ett tillfälligt hål i proppen, återställer en professionell rörspolning full kapacitet i hela ledningen.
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
                När behövs rörspolning?
              </h3>
              <p
                style={{
                  fontSize: "1.125rem",
                  lineHeight: 1.8,
                  marginBottom: "1.5rem",
                }}
                className="anim-fade-right"
              >
                Rörsystemet ger ofta tydliga varningssignaler i god tid. Vanliga tecken på att det är dags att spola rören är stopp i diskho, toalett eller golvbrunn, långsam avrinning i dusch och handfat, kluckande ljud i ledningarna samt dålig lukt från avloppen. Även återkommande rörproblem som kommer tillbaka trots att du rensat vattenlåset beror nästan alltid på beläggningar längre in i rören.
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
                Spolbil och högtrycksspolning av avlopp
              </h3>
              <p
                style={{
                  fontSize: "1.125rem",
                  lineHeight: "1.8",
                  marginBottom: "2rem",
                }}
                className="anim-fade-right"
              >
                Våra spolbilar i Stockholm och Södertälje är utrustade med högtryckspumpar, hetvattenaggregat och roterande specialmunstycken anpassade efter rörens dimension. Hetvattnet smälter effektivt bort hårdnade fettavlagringar helt utan kemikalier. Våra tekniker har dessutom kamerautrustning i bilen så att vi direkt kan{" "}
                <Link href="/rorinspektion" style={{ color: "#0284c7", fontWeight: 700, textDecoration: "underline" }}>
                  filma rören
                </Link>{" "}
                vid misstanke om skador. För bostadsrättsföreningar som planerar underhåll av hela fastigheten kan ni även läsa mer om vår{" "}
                <Link href="/stamspolning" style={{ color: "#0284c7", fontWeight: 700, textDecoration: "underline" }}>
                  planerade stamspolning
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
                Så går en rörspolning till, steg för steg
              </h3>
              <p
                style={{
                  fontSize: "1.125rem",
                  lineHeight: 1.8,
                  marginBottom: "2.5rem",
                }}
                className="anim-fade-up"
              >
                Vi arbetar metodiskt och skonsamt för att hela avloppssystemet i din villa eller fastighet ska få fritt flöde igen.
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
                    Kontroll och förberedelse
                  </h4>
                  <p style={{ lineHeight: 1.7, color: "#475569", margin: 0, fontSize: "1.05rem" }}>
                    Vi lokaliserar var stoppet eller förträngningen sitter och börjar vid rätt renslucka eller bottenledning så att lossad smuts kan spolas ut fritt mot gatan.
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
                    Högtrycksspolning med hetvatten
                  </h4>
                  <p style={{ lineHeight: 1.7, color: "#475569", margin: 0, fontSize: "1.05rem" }}>
                    Med spolbilens roterande munstycke och hetvatten under anpassat tryck löser vi upp fett, tvålrester och beläggningar längs hela rörväggen i kök, badrum och stamledning.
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
                    Flödeskontroll och kamerainspektion vid behov
                  </h4>
                  <p style={{ lineHeight: 1.7, color: "#475569", margin: 0, fontSize: "1.05rem" }}>
                    Vi återmonterar vattenlås, testar avrinningen noggrant och torkar rent runt arbetsplatsen. Vid återkommande problem kan vi direkt filma ledningen för att kontrollera rörens skick.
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
          aria-labelledby="rorspolning-priser-heading"
        >
          <div style={{ maxWidth: "min(1400px, 94vw)", margin: "0 auto", padding: "0 1rem" }}>
            <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 3.5rem" }}>
              <h2
                id="rorspolning-priser-heading"
                style={{
                  fontSize: "clamp(1.85rem, 3.5vw, 2.5rem)",
                  fontWeight: 800,
                  color: "#0f172a",
                  marginBottom: "0.85rem",
                  textTransform: "none",
                }}
              >
                Fasta priser på rörspolning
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
              Söker du pris för BRF eller företag?{" "}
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
          aria-label="Boka rörspolning eller begär offert"
        >
          <div style={{ maxWidth: "min(1280px, 92vw)", margin: "0 auto" }}>
            <QuickLeadForm
              formType="rorspolning"
              heading="Boka rörspolning eller få offert"
              subheading="Fyll i kontaktuppgifter och ort så ringer vi upp med fast prisuppgift och lediga tider."
              submitLabel="Skicka förfrågan"
              descriptionPlaceholder="Beskriv kort vad du behöver hjälp med, till exempel villaspolning, trögt avlopp eller stopp i rör."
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
          aria-labelledby="rorspolning-faq-heading"
        >
          <div style={{ maxWidth: "860px", width: "92vw", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <h2
                id="rorspolning-faq-heading"
                style={{
                  fontSize: "clamp(1.85rem, 3.5vw, 2.4rem)",
                  fontWeight: 800,
                  color: "#0f172a",
                  marginBottom: "0.75rem",
                  textTransform: "none",
                }}
              >
                Vanliga frågor om rörspolning
              </h2>
              <p style={{ color: "#475569", fontSize: "1.08rem", margin: 0 }}>
                Svar på de vanligaste frågorna om högtrycksspolning med spolbil, intervall och ROT-avdrag.
              </p>
            </div>

            <div className="nordx-faq-list" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {RORSPOLNING_FAQS.map((faq, idx) => (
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
              <span className="anim-mask-inner">Behöver du spola rören eller få bort ett stopp?</span>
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
              Ring oss direkt för snabb hjälp med spolbil eller skicka en förfrågan för en genomgång av fastighetens avloppssystem.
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
