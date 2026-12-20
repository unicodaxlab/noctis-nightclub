import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export function InstagramIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M16.6 3c.3 2.2 1.6 3.8 3.9 4v3a7.4 7.4 0 0 1-3.9-1.2v6.4A5.8 5.8 0 1 1 10.8 9.4v3.1a2.8 2.8 0 1 0 2.8 2.8V3h3Z" />
    </svg>
  );
}

export function FacebookIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" />
    </svg>
  );
}

export function SoundCloudIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M11 8.2v9.3h7.3a3.2 3.2 0 0 0 .5-6.3A5 5 0 0 0 11 8.2ZM9.6 9.2v8.3h-1V9.8l1-.6Zm-2 1.2v7.1h-1v-6.6l1-.5Zm-2 1.1v6h-1v-5.6l1-.4Zm-2 1.3v4.7h-1v-4.5l1-.2Z" />
    </svg>
  );
}
