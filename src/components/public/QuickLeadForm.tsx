"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LeadFormType, pushLeadSubmitEvent } from "@/lib/analytics";

interface QuickLeadFormProps {
  formType: Extract<LeadFormType, "akut" | "rorspolning">;
  heading?: string;
  subheading?: string;
  submitLabel?: string;
  descriptionPlaceholder?: string;
}

export default function QuickLeadForm({
  formType,
  heading = "Skicka en snabb förfrågan",
  subheading = "Fyll i dina uppgifter så ringer vi upp dig snabbt med prisuppgift och tid för utryckning.",
  submitLabel = "Skicka förfrågan",
  descriptionPlaceholder = "Beskriv kort vad som har hänt, till exempel stopp i toalett eller köksavlopp.",
}: QuickLeadFormProps) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);
      formData.set("type", formType);
      formData.set(
        "service",
        formType === "akut" ? "Akut stopp i avlopp" : "Rörspolning"
      );

      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        form.reset();
        pushLeadSubmitEvent(formType);
        router.push("/tack");
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error("Lead form error:", err);
      setStatus("error");
    }
  };

  return (
    <div className="quick-lead-card">
      <div className="quick-lead-header">
        <h2>{heading}</h2>
        <p>{subheading}</p>
      </div>

      <form onSubmit={handleSubmit} className="quick-lead-form" noValidate={false}>
        <div className="quick-lead-grid">
          <div className="quick-field">
            <label htmlFor={`lead-name-${formType}`}>Namn *</label>
            <input
              id={`lead-name-${formType}`}
              name="full-name"
              type="text"
              autoComplete="name"
              placeholder="För- och efternamn"
              required
            />
          </div>

          <div className="quick-field">
            <label htmlFor={`lead-phone-${formType}`}>Telefon *</label>
            <input
              id={`lead-phone-${formType}`}
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="070-123 45 67"
              required
            />
          </div>
        </div>

        <div className="quick-field">
          <label htmlFor={`lead-address-${formType}`}>Adress eller ort *</label>
          <input
            id={`lead-address-${formType}`}
            name="address"
            type="text"
            autoComplete="street-address"
            placeholder="Till exempel Huddinge eller Södertälje"
            required
          />
        </div>

        <div className="quick-field">
          <label htmlFor={`lead-message-${formType}`}>Kort beskrivning</label>
          <textarea
            id={`lead-message-${formType}`}
            name="message"
            rows={3}
            placeholder={descriptionPlaceholder}
          />
        </div>

        <button
          type="submit"
          className="quick-lead-submit"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Skickar..." : submitLabel}
        </button>

        <p className="quick-lead-direct">
          Behöver du hjälp på en gång? Ring oss direkt på{" "}
          <a href="tel:+46727222232">072-722 22 32</a>.
        </p>

        {status === "error" && (
          <div className="quick-lead-error" role="alert">
            Det gick inte att skicka formuläret just nu. Försök igen eller ring oss direkt på{" "}
            <a href="tel:+46727222232">072-722 22 32</a>.
          </div>
        )}
      </form>

      <style dangerouslySetInnerHTML={{ __html: `
        .quick-lead-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 24px;
          padding: 2.5rem 2rem;
          box-shadow: 0 20px 45px rgba(15, 23, 42, 0.06);
          max-width: 720px;
          margin: 0 auto;
        }
        .quick-lead-header {
          text-align: center;
          margin-bottom: 1.75rem;
        }
        .quick-lead-header h2 {
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 0.6rem 0;
          line-height: 1.2;
          text-transform: none !important;
        }
        .quick-lead-header p {
          color: #475569;
          font-size: 1.05rem;
          line-height: 1.5;
          margin: 0;
        }
        .quick-lead-form {
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
        }
        .quick-lead-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.1rem;
        }
        @media (max-width: 640px) {
          .quick-lead-card {
            padding: 1.75rem 1.25rem;
            border-radius: 20px;
          }
          .quick-lead-grid {
            grid-template-columns: 1fr;
          }
        }
        .quick-field {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          text-align: left;
        }
        .quick-field label {
          font-size: 0.92rem;
          font-weight: 600;
          color: #1e293b;
        }
        .quick-field input,
        .quick-field textarea {
          width: 100%;
          padding: 13px 15px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          background: #f8fafc;
          color: #0f172a;
          font-size: 16px;
          font-family: inherit;
          transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
          box-sizing: border-box;
        }
        .quick-field input:focus,
        .quick-field textarea:focus {
          outline: none;
          border-color: #0284c7;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.14);
        }
        .quick-lead-submit {
          margin-top: 0.4rem;
          width: 100%;
          background: #0284c7;
          color: #ffffff;
          border: none;
          border-radius: 10px;
          padding: 16px 24px;
          font-size: 1.05rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 6px 18px rgba(2, 132, 199, 0.28);
          transition: background-color 0.2s ease, transform 0.15s ease;
        }
        .quick-lead-submit:hover:not(:disabled) {
          background: #0369a1;
          transform: translateY(-1px);
        }
        .quick-lead-submit:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .quick-lead-direct {
          text-align: center;
          font-size: 0.92rem;
          color: #475569;
          margin: 0.25rem 0 0 0;
        }
        .quick-lead-direct a {
          color: #0284c7;
          font-weight: 700;
          text-decoration: none;
        }
        .quick-lead-direct a:hover {
          text-decoration: underline;
        }
        .quick-lead-error {
          padding: 0.9rem 1rem;
          background: #fef2f2;
          border: 1px solid #fecaca;
          border-radius: 10px;
          color: #b91c1c;
          font-size: 0.95rem;
          text-align: center;
        }
        .quick-lead-error a {
          color: #991b1b;
          font-weight: 700;
          text-decoration: underline;
        }
      ` }} />
    </div>
  );
}
