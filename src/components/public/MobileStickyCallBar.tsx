"use client";

import React from "react";
import { usePathname } from "next/navigation";

export default function MobileStickyCallBar() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <div className="mobile-sticky-bottom-bar hide-on-desktop" role="region" aria-label="Akut jour">
      <div className="mobile-sticky-container">
        <div className="mobile-sticky-text">
          <span className="mobile-sticky-pulse" aria-hidden="true"></span>
          <strong>Akut stopp? Vi svarar dygnet runt</strong>
        </div>
        <a id="sticky-call-btn" href="tel:+46727222232" className="mobile-sticky-btn">
          Ring 072-722 22 32
        </a>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .mobile-sticky-bottom-bar {
          display: none !important;
        }
        @media (max-width: 900px) {
          body {
            padding-bottom: calc(76px + env(safe-area-inset-bottom, 0px)) !important;
          }
          .mobile-sticky-bottom-bar {
            display: block !important;
            position: fixed;
            bottom: 0;
            left: 0;
            width: 100%;
            background: #ffffff;
            z-index: 9990;
            box-shadow: 0 -4px 18px rgba(15, 23, 42, 0.12);
            padding: 12px 0;
            padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px));
            border-top: 1px solid #e2e8f0;
          }
          .mobile-sticky-container {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            max-width: min(1400px, 94vw);
            margin: 0 auto;
            padding: 0 12px;
          }
          .mobile-sticky-text {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 0.85rem;
            color: #0f172a;
            line-height: 1.25;
            min-width: 0;
            flex: 1;
          }
          .mobile-sticky-text strong {
            font-weight: 700;
          }
          .mobile-sticky-pulse {
            display: inline-block;
            width: 9px;
            height: 9px;
            min-width: 9px;
            background-color: #ef4444;
            border-radius: 50%;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.22);
          }
          .mobile-sticky-btn {
            background: #0284c7;
            color: #ffffff !important;
            padding: 11px 14px;
            border-radius: 8px;
            font-weight: 700;
            font-size: 0.88rem;
            text-decoration: none !important;
            white-space: nowrap;
            flex-shrink: 0;
            box-shadow: 0 4px 10px rgba(2, 132, 199, 0.3);
            transition: background-color 0.2s ease;
          }
          .mobile-sticky-btn:active {
            background: #0369a1;
          }
        }
      ` }} />
    </div>
  );
}
