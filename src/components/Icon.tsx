import type { ReactNode } from "react";

type Props = { name: string; className?: string };

const paths: Record<string, ReactNode> = {
  window: (<><rect x="3" y="3" width="18" height="18" rx="1" /><path d="M12 3v18M3 12h18" /></>),
  door: (<><path d="M5 21V3h14v18" /><path d="M3 21h18" /><circle cx="15" cy="12" r="1" /></>),
  building: (<><rect x="4" y="2" width="16" height="20" rx="1" /><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" /></>),
  rail: (<><path d="M3 6h18M3 18h18M6 6v12M10 6v12M14 6v12M18 6v12" /></>),
  roof: (<><path d="M2 10 12 4l10 6" /><path d="M5 10v10M19 10v10M5 14h14" /></>),
  tool: (<><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" /></>),
  check: <path d="M20 6 9 17l-5-5" />,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />,
  whatsapp: (<><path d="m3 21 1.6-4.7A9 9 0 1 1 7.9 19.5z" /><path d="M9 8.5c0 3.6 2.9 6.5 6.5 6.5l.5-2-2-1-1 .8a5 5 0 0 1-1.8-1.8l.8-1-1-2z" /></>),
  instagram: (<><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4.5" /><path d="M17.5 6.5h.01" /></>),
  tiktok: <path d="M13 3v12.5a4 4 0 1 1-4-4M13 3c.3 3 2.4 5.2 6 5.5" />,
  mail: (<><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></>),
  pin: (<><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>),
  clock: (<><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>),
  arrow: <path d="M5 12h14M13 5l7 7-7 7" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  leaf: (<><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z" /><path d="M2 21c0-3 1.9-5.4 5.2-6" /></>),
  star: <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />,
  award: (<><circle cx="12" cy="8" r="6" /><path d="M15.5 13 17 22l-5-3-5 3 1.5-9" /></>),
};

export default function Icon({ name, className = "w-6 h-6" }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={name === "star" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
