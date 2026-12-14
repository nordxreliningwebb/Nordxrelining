import React from "react";

export const FALLBACK_PRIVATE_PLANS = [
  {
    id: "fallback-stopp",
    title: "Stopp i avlopp",
    category: "Privatpersoner",
    price: "2499 kr efter ROT",
    description:
      "Effektiv avloppsrensning med kort varsel. Oavsett vad som orsakat stoppet åtgärdar vi det med skonsamma, moderna metoder och vår kompletta spolbilsutrustning.|||NOTICE|||Vänligen observera att tillägg för jour, högre våningsplan och stadstillägg inte ingår i priset.",
    features: ["/ timme", "Inkl bilavgift", "Inkl. framkörning (inom 20 km)"],
    cta_text: "Ring nu",
    cta_link: "+46727222232",
  },
  {
    id: "fallback-villaspolning",
    title: "Villaspolning",
    category: "Privatpersoner",
    price: "4499 kr efter ROT",
    description:
      "Förebygg problem innan de uppstår. Vi genomför en grundlig stam- och rörspolning i hela fastigheten så att du slipper akuta stopp och kostsamma överraskningar.|||NOTICE|||Vänligen observera att tillägg för jour, högre våningsplan och stadstillägg inte ingår i priset.",
    features: ["Inkl. framkörning (max 35 km)", "Spolning och undersökning", "Inkl. bilavgift"],
    cta_text: "Ring nu",
    cta_link: "+46727222232",
  },
  {
    id: "fallback-rorinspektion",
    title: "Rörinspektion",
    category: "Privatpersoner",
    price: "2999 kr efter ROT",
    description:
      "Identifiera problem innan de orsakar kostsamma skador. Vår rörinspektion kartlägger avloppets skick i detalj och levereras tillsammans med ett komplett besiktningsprotokoll.|||NOTICE|||Vänligen observera att tillägg för jour, högre våningsplan och stadstillägg inte ingår i priset.",
    features: ["1 timmes kamerainspektion", "Inkl bilavgift"],
    cta_text: "Ring nu",
    cta_link: "+46727222232",
  },
];

function formatCtaHref(plan: any): string {
  if (plan.cta_link) {
    const trimmed = String(plan.cta_link).trim();
    if (/^[0-9+\s-]+$/.test(trimmed)) {
      const cleaned = trimmed.replace(/[\s-]+/g, "");
      if (cleaned.startsWith("+")) return `tel:${cleaned}`;
      if (cleaned.startsWith("0")) return `tel:+46${cleaned.slice(1)}`;
      return `tel:${cleaned}`;
    }
    return trimmed;
  }
  const cat = plan.category?.toLowerCase() || "";
  if (cat === "företag" || cat === "foretag" || cat === "fA retag") {
    return "/kontakt";
  }
  return "tel:+46727222232";
}

export default function PricePlanCard({ plan }: { plan: any }) {
  let featuresArray: string[] = [];

  if (Array.isArray(plan.features)) {
    featuresArray = plan.features;
  } else if (typeof plan.features === "string") {
    try {
      const parsed = JSON.parse(plan.features);
      featuresArray = Array.isArray(parsed) ? parsed : [plan.features];
    } catch {
      featuresArray = [plan.features];
    }
  }

  const rawDesc = plan.description || "";
  let desc = rawDesc;
  let noticeText = "";
  if (rawDesc.includes("|||NOTICE|||")) {
    const parts = rawDesc.split("|||NOTICE|||");
    desc = parts[0];
    noticeText = parts[1] || "";
  }

  const parsePrice = (p: string) => {
    if (!p) return { main: "2499", suffix: "kr efter ROT", isRequest: false };
    if (p.toLowerCase().includes("förfrågan")) {
      return { main: p, suffix: "", isRequest: true };
    }
    const match = p.match(/^([\d\s]+)(.*)$/);
    if (match) {
      return { main: match[1].trim(), suffix: match[2].trim(), isRequest: false };
    }
    return { main: p, suffix: "", isRequest: false };
  };

  const { main, suffix, isRequest } = parsePrice(String(plan.price || ""));

  const renderNotice = (text: string) => {
    if (!text) return null;
    return (
      <div
        style={{
          fontSize: "0.85rem",
          color: "rgba(255,255,255,0.9)",
          background: "transparent",
          border: "1px solid rgba(255,255,255,0.3)",
          padding: "12px 14px",
          borderRadius: "8px",
          marginBottom: "1.5rem",
          textAlign: "left",
          lineHeight: 1.4,
        }}
      >
        {text.split(/(\*\*.*?\*\*)/g).map((part, i) =>
          part.startsWith("**") && part.endsWith("**") ? (
            <strong key={i} style={{ color: "#ffffff", fontWeight: 700 }}>
              {part.slice(2, -2)}
            </strong>
          ) : (
            part
          )
        )}
      </div>
    );
  };

  const priceMarkup = `
    <div style="display:flex; justify-content:center; align-items:baseline; flex-wrap:wrap; gap:6px;">
      <span style="font-size:${isRequest ? "2rem" : "4.5rem"}; font-weight:800; line-height:0.9; letter-spacing:-1px; white-space:${isRequest ? "nowrap" : "normal"};">${main}</span>
      ${suffix ? `<span style="font-size:1.1rem; font-weight:600; white-space:nowrap; opacity:0.9;">${suffix}</span>` : ""}
    </div>
  `;

  const ctaHref = formatCtaHref(plan);
  const cat = plan.category?.toLowerCase() || "";
  const isBusiness = cat === "företag" || cat === "foretag" || cat === "fA retag";
  const ctaLabel = plan.cta_text || (isBusiness ? "KONTAKTA OSS" : "Ring nu");
  const isPopular = Boolean(plan.isPopular || plan.is_popular);

  return (
    <article
      className={`pricing-card water-fill-card ${isPopular ? "wave-2 campaign-card-highlight" : "wave-1"} anim-stagger-child`}
    >
      {isPopular && (
        <div
          style={{
            position: "absolute",
            top: "-7px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#48bb78",
            color: "white",
            padding: "0.25rem 1rem",
            borderRadius: "0 0 10px 10px",
            fontSize: "0.75rem",
            fontWeight: "700",
            letterSpacing: "1px",
            zIndex: 10,
            whiteSpace: "nowrap",
          }}
        >
          {plan.campaign_text || "KAMPANJ 20% RABATT"}
        </div>
      )}
      <div className="water-fill-container">
        <svg className="water-fill-wave-1" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 C150,10 350,110 600,60 C850,10 1050,110 1200,60 L1200,120 L0,120 Z"></path>
        </svg>
        <svg className="water-fill-wave-2" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 C150,110 350,10 600,60 C850,110 1050,10 1200,60 L1200,120 L0,120 Z"></path>
        </svg>
        <svg className="water-fill-wave-3" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 C250,130 350,-10 600,60 C850,130 950,-10 1200,60 L1200,120 L0,120 Z"></path>
        </svg>
      </div>

      <div className="water-fill-content" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.75rem", color: "#ffffff", marginBottom: "0.75rem" }}>
          {plan.title || plan.name}
        </h3>
        <p
          style={{
            color: "rgba(255,255,255,0.95)",
            marginBottom: "1.5rem",
            fontSize: "0.95rem",
            minHeight: "130px",
            lineHeight: 1.4,
          }}
          dangerouslySetInnerHTML={{ __html: desc }}
        />

        <div
          style={{ color: "#ffffff", marginBottom: "2.5rem", fontFamily: "'Outfit', sans-serif" }}
          dangerouslySetInnerHTML={{ __html: priceMarkup }}
        />

        {featuresArray && featuresArray.length > 0 && (
          <ul style={{ listStyle: "none", padding: "0", margin: "0 0 2rem", textAlign: "left", color: "#ffffff" }}>
            {featuresArray.map((feature: string, i: number) => (
              <li
                key={i}
                style={{
                  marginBottom: "1rem",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.75rem",
                  fontSize: "0.95rem",
                  lineHeight: 1.4,
                }}
              >
                <svg
                  style={{ flexShrink: 0, marginTop: "2px" }}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2.5"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span dangerouslySetInnerHTML={{ __html: feature }} />
              </li>
            ))}
          </ul>
        )}

        {!isPopular && plan.campaign_text && (
          <div
            style={{
              fontSize: "0.85rem",
              color: "rgba(255,255,255,0.8)",
              textAlign: "left",
              marginBottom: "2rem",
            }}
            dangerouslySetInnerHTML={{ __html: plan.campaign_text }}
          />
        )}

        {renderNotice(noticeText)}

        <a href={ctaHref} className="water-btn" style={{ marginTop: "auto" }}>
          {ctaLabel}
        </a>
      </div>
    </article>
  );
}
