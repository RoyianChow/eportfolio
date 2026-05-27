"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    Calendly?: {
      initBadgeWidget: (options: {
        url: string;
        text: string;
        color: string;
        textColor: string;
        branding: boolean;
      }) => void;
    };
  }
}

const CALENDLY_URL = "https://calendly.com/rmanicorporate/new-meeting";
const CALENDLY_SCRIPT =
  "https://assets.calendly.com/assets/external/widget.js";
const CALENDLY_STYLES =
  "https://assets.calendly.com/assets/external/widget.css";

export function CalendlyPopupWidget() {
  useEffect(() => {
    const existingLink = document.querySelector(
      `link[href="${CALENDLY_STYLES}"]`
    );

    if (!existingLink) {
      const link = document.createElement("link");
      link.href = CALENDLY_STYLES;
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
  }, []);

  const initializeCalendly = () => {
    if (!window.Calendly) return;

    const existingBadge = document.querySelector(".calendly-badge-widget");
    if (existingBadge) {
      existingBadge.remove();
    }

    window.Calendly.initBadgeWidget({
      url: CALENDLY_URL,
      text: "Schedule time with me",
      color: "#18181b",
      textColor: "#ffffff",
      branding: true,
    });
  };

  return (
    <Script
      src={CALENDLY_SCRIPT}
      strategy="afterInteractive"
      onReady={initializeCalendly}
    />
  );
}