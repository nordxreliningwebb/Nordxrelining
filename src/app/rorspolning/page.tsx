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

        .rs-hero {
          background: #faf8f5;
          padding: 130px 0 72px;
        }
        .rs-container {
          max-width: min(1280px, 92vw);
          margin: 0 auto;
        }
        .rs-hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 3rem;
          align-items: center;
        }
        .rs-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #e0f2fe;
          color: #0369a1;
          font-weight: 700;
          font-size: 0.85rem;
          padding: 6px 14px;
          border-radius: 999px;
          margin-bottom: 1.1rem;
        }
        .rs-h1 {
          font-size: clamp(2rem, 4.2vw, 3.2rem);
          font-weight: 800;
          color: #0f172a;
          line-height: 1.12;
          letter-spacing: -0.02em;
          margin: 0 0 1.1rem 0;
          text-transform: none !important;
        }
        .rs-sub {
          font-size: clamp(1.05rem, 2vw, 1.2rem);
          color: #334155;
          line-height: 1.6;
          margin: 0 0 1.75rem 0;
          max-width: 620px;
        }
        .rs-cta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.9rem;
          margin-bottom: 1.75rem;
        }
        .rs-btn-primary {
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
        .rs-btn-primary:hover {
          background: #0369a1;
          transform: translateY(-2px);
        }
        .rs-btn-secondary {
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
        .rs-btn-secondary:hover {
          border-color: #0284c7;
          background: #f8fafc;
        }
        .rs-trust-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem 1.25rem;
          padding-top: 1rem;
          border-top: 1px solid #e2e8f0;
          font-size: 0.94rem;
          font-weight: 600;
          color: #1e293b;
        }
        .rs-trust-item {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .rs-trust-star {
          color: #f59e0b;
          font-size: 1.05rem;
        }
        .rs-trust-check {
          color: #0284c7;
          font-weight: 800;
        }
        .rs-hero-image-wrap {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 20px 45px rgba(15, 23, 42, 0.1);
          aspect-ratio: 4 / 3;
          background: #e2e8f0;
        }

        .rs-section {
          padding: 72px 0;
        }
        .rs-section-header {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 3rem;
        }
        .rs-section-header h2 {
          font-size: clamp(1.75rem, 3.2vw, 2.4rem);
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 0.75rem 0;
          line-height: 1.2;
          text-transform: none !important;
        }
        .rs-section-header p {
          font-size: 1.08rem;
          color: #475569;
          line-height: 1.6;
          margin: 0;
        }

        .rs-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2.5rem;
          align-items: start;
        }
        .rs-content-box {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 22px;
          padding: 2.25rem 2rem;
          box-shadow: 0 10px 28px rgba(15, 23, 42, 0.04);
        }
        .rs-content-box h2 {
          font-size: clamp(1.55rem, 2.8vw, 2.1rem);
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 1rem 0;
          line-height: 1.2;
          text-transform: none !important;
        }
        .rs-content-box p {
          color: #334155;
          font-size: 1.03rem;
          line-height: 1.7;
          margin: 0 0 1rem 0;
        }
        .rs-content-box p:last-child {
          margin-bottom: 0;
        }

        .rs-signs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.25rem;
        }
        .rs-sign-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 18px;
          padding: 1.75rem 1.5rem;
          box-shadow: 0 8px 20px rgba(15, 23, 42, 0.03);
        }
        .rs-sign-card h3 {
          font-size: 1.18rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0 0 0.55rem 0;
          display: flex;
          align-items: center;
          gap: 8px;
          text-transform: none !important;
        }
        .rs-sign-card p {
          color: #475569;
          font-size: 0.98rem;
          line-height: 1.6;
          margin: 0;
        }

        .rs-areas-box {
          background: #0284c7;
          color: #ffffff;
          border-radius: 24px;
          padding: 3rem 2rem;
          text-align: center;
        }
        .rs-areas-box h2 {
          font-size: clamp(1.65rem, 3vw, 2.25rem);
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 0.75rem 0;
          text-transform: none !important;
        }
        .rs-areas-box p {
          color: rgba(255, 255, 255, 0.92);
          font-size: 1.05rem;
          max-width: 640px;
          margin: 0 auto 1.75rem;
          line-height: 1.6;
        }
        .rs-area-pills {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.65rem;
        }
        .rs-area-pill {
          background: rgba(255, 255, 255, 0.16);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: #ffffff;
          font-weight: 600;
          font-size: 0.95rem;
          padding: 8px 18px;
          border-radius: 999px;
        }

        @media (max-width: 900px) {
          .rs-hero {
            margin-top: -85px;
            padding: 102px 0 44px;
          }
          .rs-hero-grid,
          .rs-two-col {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }
          .rs-cta-row {
            flex-direction: column;
          }
          .rs-btn-primary,
          .rs-btn-secondary {
            width: 100%;
            box-sizing: border-box;
          }
          .rs-section {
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
        <section className="rs-hero" aria-labelledby="rorspolning-hero-heading">
          <div className="rs-container">
            <div className="rs-hero-grid">
              <div>
                <div className="rs-badge">
                  <span>Högtrycksspolning med hetvatten</span>
                </div>

                <h1 id="rorspolning-hero-heading" className="rs-h1">
                  Rörspolning med spolbil, vi löser stopp och rörproblem
                </h1>

                <p className="rs-sub">
                  Effektiv avloppsspolning för villa, radhus, BRF och företag. Vi spolar rören rena på djupet med hetvatten, tar bort stopp och förebygger kostsamma vattenskador.
                </p>

                <div className="rs-cta-row">
                  <a href="tel:+46727222232" className="rs-btn-primary">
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
                  <a href="#offert-form" className="rs-btn-secondary">
                    Få offert
                  </a>
                </div>

                <div className="rs-trust-row" aria-label="Trygghetsgarantier">
                  <span className="rs-trust-item">
                    <span className="rs-trust-star" aria-hidden="true">★</span>
                    <span>{ratingFormatted}/5 på Google</span>
                  </span>
                  <span className="rs-trust-item">
                    <span className="rs-trust-check" aria-hidden="true">✓</span>
                    <span>Fasta priser efter ROT</span>
                  </span>
                  <span className="rs-trust-item">
                    <span className="rs-trust-check" aria-hidden="true">✓</span>
                    <span>Jour dygnet runt</span>
                  </span>
                  <span className="rs-trust-item">
                    <span className="rs-trust-check" aria-hidden="true">✓</span>
                    <span>Kamerainspektion vid behov</span>
                  </span>
                </div>
              </div>

              <div className="rs-hero-image-wrap">
                <Image
                  src="/rorspolning-opt.jpeg"
                  alt="Rörspolning och högtrycksspolning av avlopp hos NordX Relining"
                  fill
                  sizes="(max-width: 900px) 92vw, 520px"
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* VAD ÄR RÖRSPOLNING + SPOLBIL HÖGTRYCKSSPOLNING */}
        <section className="rs-section" style={{ background: "#ffffff" }} aria-labelledby="vad-ar-rorspolning-heading">
          <div className="rs-container">
            <div className="rs-two-col">
              <div className="rs-content-box">
                <h2 id="vad-ar-rorspolning-heading">Vad är rörspolning?</h2>
                <p>
                  Rörspolning, även kallat avloppsspolning, innebär att avloppsledningarna rengörs invändigt från fett, tvålrester, hår, kalk och slam som byggs upp längs rörväggarna över tid. När beläggningarna tjocknar krymper rörets fria diameter, vilket till slut leder till dålig avrinning eller akuta stopp.
                </p>
                <p>
                  Till skillnad från propplösare eller enkla rensband som bara gör ett litet hål rakt igenom proppen, återställer en professionell rörspolning full kapacitet i hela ledningen. För flerbostadshus och bostadsrättsföreningar som vill spola fastighetens samtliga stammar enligt underhållsplan kan du även läsa mer om vår{" "}
                  <Link href="/stamspolning" style={{ color: "#0284c7", fontWeight: 700, textDecoration: "none" }}>
                    planerade stamspolning
                  </Link>
                  .
                </p>
              </div>

              <div className="rs-content-box">
                <h2>Spolbil och högtrycksspolning av avlopp</h2>
                <p>
                  Våra spolbilar är utrustade med högtryckspumpar, hetvattenaggregat och roterande specialmunstycken för olika rördimensioner. Hetvattnet smälter effektivt bort hårdnade fettavlagringar samtidigt som det bakåtriktade vattentrycket driver slangen framåt och transporterar ut smutsen ur systemet.
                </p>
                <p>
                  Metoden är helt kemikaliefri och skonsam för rören. Våra tekniker har dessutom inspektionskamera i bilen, så att vi direkt kan{" "}
                  <Link href="/rorinspektion" style={{ color: "#0284c7", fontWeight: 700, textDecoration: "none" }}>
                    filma rören
                  </Link>{" "}
                  om vi misstänker sprickor, rötter eller förskjutna skarvar. Har du redan fått ett totalstopp hittar du vår dygnet runt-öppna jour under{" "}
                  <Link href="/akut-stopp-i-avlopp" style={{ color: "#0284c7", fontWeight: 700, textDecoration: "none" }}>
                    akut stopp i avlopp
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* NÄR BEHÖVS RÖRSPOLNING */}
        <section className="rs-section" style={{ background: "#faf8f5" }} aria-labelledby="nar-behovs-heading">
          <div className="rs-container">
            <div className="rs-section-header">
              <h2 id="nar-behovs-heading">När behövs rörspolning?</h2>
              <p>
                Rörsystemet ger ofta tydliga varningssignaler innan ett fullständigt stopp eller en vattenskada inträffar.
              </p>
            </div>

            <div className="rs-signs-grid">
              <div className="rs-sign-card">
                <h3>
                  <span className="rs-trust-check" aria-hidden="true">✓</span>
                  <span>Stopp i avloppet</span>
                </h3>
                <p>
                  Vattnet står helt stilla i diskhon, toaletten eller golvbrunnen och rinner inte undan. Med spolbil löser vi stoppet direkt vid källan.
                </p>
              </div>

              <div className="rs-sign-card">
                <h3>
                  <span className="rs-trust-check" aria-hidden="true">✓</span>
                  <span>Långsam avrinning</span>
                </h3>
                <p>
                  Om vattnet sjunker undan långsamt i duschen eller handfatet och det hörs kluckande ljud i rören håller en förträngning på att bildas.
                </p>
              </div>

              <div className="rs-sign-card">
                <h3>
                  <span className="rs-trust-check" aria-hidden="true">✓</span>
                  <span>Dålig lukt från rören</span>
                </h3>
                <p>
                  Unken avloppslukt i kök, badrum eller tvättstuga beror ofta på gamla fett- och slamavlagringar i ledningarna som behöver spolas bort med hetvatten.
                </p>
              </div>

              <div className="rs-sign-card">
                <h3>
                  <span className="rs-trust-check" aria-hidden="true">✓</span>
                  <span>Återkommande rörproblem</span>
                </h3>
                <p>
                  När du har rensat vattenlåset men problemet kommer tillbaka efter några veckor sitter beläggningen djupare in i avloppssystemet.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PRISER */}
        <section className="rs-section" style={{ background: "#ffffff" }} aria-labelledby="rorspolning-priser-heading">
          <div className="rs-container">
            <div className="rs-section-header">
              <h2 id="rorspolning-priser-heading">Fasta priser på rörspolning</h2>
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
              Söker du pris för BRF eller företag?{" "}
              <Link href="/priser" style={{ color: "#0284c7", fontWeight: 700, textDecoration: "none" }}>
                Se våra företagspriser här
              </Link>
              .
            </p>
          </div>
        </section>

        {/* AREA SERVED */}
        <section className="rs-section" style={{ background: "#faf8f5" }} aria-labelledby="rorspolning-omraden-heading">
          <div className="rs-container">
            <div className="rs-areas-box">
              <h2 id="rorspolning-omraden-heading">Områden vi utför rörspolning i</h2>
              <p>
                Vi hjälper villaägare, bostadsrättsföreningar och företag i södra och norra Stockholm samt Södertälje med omnejd.
              </p>
              <div className="rs-area-pills">
                {AREAS_SERVED.map((area) => (
                  <span key={area} className="rs-area-pill">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SHORT FORM */}
        <section id="offert-form" className="rs-section" style={{ background: "#ffffff", scrollMarginTop: "95px" }} aria-label="Boka rörspolning eller begär offert">
          <div className="rs-container">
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
        <section className="rs-section" style={{ background: "#f8fafc" }} aria-labelledby="rorspolning-faq-heading">
          <div className="rs-container" style={{ maxWidth: "860px" }}>
            <div className="rs-section-header">
              <h2 id="rorspolning-faq-heading">Vanliga frågor om rörspolning</h2>
              <p>Svar på de vanligaste frågorna om högtrycksspolning med spolbil, intervall och ROT-avdrag.</p>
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

        {/* FINAL CTA BAND */}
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
              Behöver du spola rören eller få bort ett stopp?
            </h2>
            <p
              style={{
                fontSize: "1.12rem",
                lineHeight: 1.6,
                marginBottom: "2rem",
                color: "rgba(255, 255, 255, 0.94)",
              }}
            >
              Ring oss direkt för snabb hjälp med spolbil eller boka en genomgång av husets avloppssystem.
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
              <span>Ring oss: 072-722 22 32</span>
            </a>
          </div>
        </section>
      </main>
    </FrontendLayout>
  );
}
