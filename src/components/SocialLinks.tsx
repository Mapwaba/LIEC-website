import React from "react";

interface SocialLinksProps {
  variant?: "dark" | "light";
  className?: string;
}

const SOCIAL_ITEMS = [
  {
    name: "Instagram",
    label: "LIEC Consulting",
    ariaLabel: "Instagram — LIEC Consulting (nouvel onglet)",
    href: "https://www.instagram.com/liecconsulting/",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5 shrink-0"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    label: "Contact LIEC",
    ariaLabel: "WhatsApp — Contact LIEC (nouvel onglet)",
    href: "https://wa.me/243803615543",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 shrink-0"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.27-1.38c1.45.79 3.08 1.21 4.77 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.18-4.95-4.38-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.14.49.22.56.34.07.12.07.7-.17 1.38z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    label: "LIEC Consulting",
    ariaLabel: "TikTok — LIEC Consulting (nouvel onglet)",
    href: "https://www.tiktok.com/@liecconsulting?lang=en",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 shrink-0"
      >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V8.9a6.33 6.33 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2 6.34 6.34 0 0 0 9.49 21.54a6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.77 1.52V6.96a4.85 4.85 0 0 1-1.01-.27z" />
      </svg>
    ),
  },
];

export default function SocialLinks({ variant = "dark", className = "" }: SocialLinksProps) {
  const isDark = variant === "dark";

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`} aria-label="Réseaux sociaux LIEC">
      {SOCIAL_ITEMS.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.ariaLabel}
          title={`${item.name} — ${item.label}`}
          className={
            isDark
              ? "inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-primary/50 hover:bg-secondary text-surface border border-surface/15 hover:border-secondary-fixed/50 transition-all text-xs font-semibold"
              : "inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-primary-container text-primary-container hover:text-surface border border-primary-container/15 shadow-sm transition-all text-xs font-semibold"
          }
        >
          <span className={isDark ? "text-tertiary-fixed" : "text-secondary"}>{item.icon}</span>
          <span>{item.label}</span>
        </a>
      ))}
    </div>
  );
}
