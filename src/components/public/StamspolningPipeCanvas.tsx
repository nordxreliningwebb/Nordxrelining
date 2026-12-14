import React from "react";

export default function StamspolningPipeCanvas() {
  return (
    <svg
      id="dynamic-pipe-canvas"
      style={{
        position: "absolute",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
      }}
    >
      <defs id="dynamic-pipe-defs">
        <linearGradient id="premium-pipe" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#cbd5e1"></stop>
          <stop offset="12%" stopColor="#f8fafc"></stop>
          <stop offset="25%" stopColor="#ffffff"></stop>
          <stop offset="45%" stopColor="#e2e8f0"></stop>
          <stop offset="85%" stopColor="#94a3b8"></stop>
          <stop offset="100%" stopColor="#64748b"></stop>
        </linearGradient>

        <linearGradient id="cut-edge-l" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94a3b8"></stop>
          <stop offset="20%" stopColor="#f8fafc"></stop>
          <stop offset="100%" stopColor="#cbd5e1"></stop>
        </linearGradient>
        <linearGradient id="cut-edge-r" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#cbd5e1"></stop>
          <stop offset="80%" stopColor="#f8fafc"></stop>
          <stop offset="100%" stopColor="#94a3b8"></stop>
        </linearGradient>

        <linearGradient id="metal-bracket" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#475569"></stop>
          <stop offset="25%" stopColor="#94a3b8"></stop>
          <stop offset="50%" stopColor="#ffffff"></stop>
          <stop offset="75%" stopColor="#94a3b8"></stop>
          <stop offset="100%" stopColor="#475569"></stop>
        </linearGradient>

        <linearGradient id="dirt-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5c4033"></stop>
          <stop offset="50%" stopColor="#4a3225"></stop>
          <stop offset="100%" stopColor="#2d1c13"></stop>
        </linearGradient>
        <linearGradient id="dirt-highlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7a5542"></stop>
          <stop offset="100%" stopColor="#4a3225"></stop>
        </linearGradient>

        <filter id="dirt-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="12" stdDeviation="6" floodColor="#000000" floodOpacity="0.8"></feDropShadow>
        </filter>
        <filter id="bracket-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#000000" floodOpacity="0.5"></feDropShadow>
        </filter>
        <filter id="hose-shadow" x="-50%" y="-10%" width="200%" height="120%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000000" floodOpacity="0.75"></feDropShadow>
        </filter>

        <style
          dangerouslySetInnerHTML={{
            __html: `
              @keyframes sprayPulse {
                0% { opacity: 0.6; transform: scaleY(0.95); }
                100% { opacity: 1; transform: scaleY(1.05); }
              }
              @keyframes nozzleSpin {
                0% { transform: rotateY(0deg); }
                100% { transform: rotateY(360deg); }
              }
              .spray-particles path {
                transform-origin: center top;
                transition: opacity 0.3s ease, transform 0.3s ease;
                opacity: 0.8;
              }
              .nozzle-rotator {
                transform-origin: 100px 45px;
                transition: transform 0.3s ease;
              }
              .is-spraying .spray-mist { animation: sprayPulse 0.08s infinite alternate; }
              .is-spraying .spray-jet { animation: sprayPulse 0.06s infinite alternate-reverse; }
              .is-spraying .spray-core { animation: sprayPulse 0.1s infinite alternate; }
              .is-spraying .nozzle-rotator { animation: nozzleSpin 0.12s linear infinite; }
            `,
          }}
        />
      </defs>

      <g id="dynamic-pipe-group"></g>

      <g id="dynamic-nozzle" style={{ opacity: 0 }}>
        <g className="spray-particles">
          <path
            className="spray-mist"
            d="M 100 40 L 40 220 M 100 40 L 100 240 M 100 40 L 160 220"
            stroke="rgba(0,200,255,0.4)"
            strokeWidth="30"
            strokeLinecap="round"
            filter="blur(8px)"
          ></path>
          <path
            className="spray-jet"
            d="M 100 40 L 50 200 M 100 40 L 100 220 M 100 40 L 150 200"
            stroke="#ffffff"
            strokeWidth="10"
            strokeLinecap="round"
            filter="blur(2px)"
          ></path>
          <path
            className="spray-core"
            d="M 100 40 L 60 180 M 100 40 L 100 200 M 100 40 L 140 180"
            stroke="#00d8ff"
            strokeWidth="4"
            strokeLinecap="round"
          ></path>
        </g>
        <g filter="url(#bracket-shadow)">
          <rect x="92" y="-5" width="16" height="20" fill="#1e293b"></rect>
          <rect x="86" y="10" width="28" height="5" fill="#0f172a"></rect>
          <rect x="97" y="-5" width="6" height="20" fill="#475569" opacity="0.6"></rect>
          <rect x="99.25" y="-5" width="1.5" height="20" fill="#ffffff" opacity="0.4"></rect>

          <g className="nozzle-rotator">
            <path d="M 75 15 L 125 15 L 125 45 L 75 45 Z" fill="url(#metal-bracket)"></path>
            <rect x="75" y="22" width="50" height="3" fill="#0f172a" opacity="0.7"></rect>
            <rect x="75" y="30" width="50" height="3" fill="#0f172a" opacity="0.7"></rect>
            <rect x="75" y="38" width="50" height="3" fill="#0f172a" opacity="0.7"></rect>
            <path d="M 75 45 L 125 45 L 110 65 L 90 65 Z" fill="url(#premium-pipe)"></path>
            <path d="M 90 65 L 110 65 L 106 72 L 94 72 Z" fill="#1e293b"></path>
            <ellipse cx="100" cy="70" rx="3" ry="1.5" fill="#000000"></ellipse>
            <ellipse cx="90" cy="60" rx="2" ry="3" fill="#000000" transform="rotate(30, 90, 60)"></ellipse>
            <ellipse cx="110" cy="60" rx="2" ry="3" fill="#000000" transform="rotate(-30, 110, 60)"></ellipse>
          </g>
        </g>
      </g>
    </svg>
  );
}
