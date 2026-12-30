import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const iconDefaults = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  strokeWidth: 1.8,
  viewBox: "0 0 24 24",
};

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" width="20" height="20" {...iconDefaults} {...props}>
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  );
}

export function BowlIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" width="28" height="28" {...iconDefaults} {...props}>
      <path d="M4 11h16c-.4 5.2-3.1 8-8 8s-7.6-2.8-8-8Z" />
      <path d="M7 21h10M16 4l-4 7M18.5 5.5l-2.8 2.8" />
    </svg>
  );
}

export function CartIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" width="24" height="24" {...iconDefaults} {...props}>
      <path d="M3 4h2l1.8 10.2a2 2 0 0 0 2 1.7h7.8a2 2 0 0 0 1.9-1.5L20 8H6" />
      <circle cx="9" cy="20" r="1" />
      <circle cx="17" cy="20" r="1" />
    </svg>
  );
}

export function FamilyMealIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" width="28" height="28" {...iconDefaults} {...props}>
      <path d="M4 11.5 12 5l8 6.5V20H4v-8.5Z" />
      <path d="M9 14.5c0-1.2 1-2 2-2 .7 0 1 .3 1 .3s.3-.3 1-.3c1 0 2 .8 2 2 0 1.7-3 3.5-3 3.5s-3-1.8-3-3.5Z" />
    </svg>
  );
}

export function GrainIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" width="28" height="28" {...iconDefaults} {...props}>
      <path d="M12 21V5" />
      <path d="M12 9c-3.4 0-5-1.8-5-4.5 3.3 0 5 1.7 5 4.5ZM12 13c-3.4 0-5-1.8-5-4.5 3.3 0 5 1.7 5 4.5ZM12 17c-3.4 0-5-1.8-5-4.5 3.3 0 5 1.7 5 4.5Z" />
      <path d="M12 9c3.4 0 5-1.8 5-4.5-3.3 0-5 1.7-5 4.5ZM12 13c3.4 0 5-1.8 5-4.5-3.3 0-5 1.7-5 4.5ZM12 17c3.4 0 5-1.8 5-4.5-3.3 0-5 1.7-5 4.5Z" />
    </svg>
  );
}

export function MineralIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" width="28" height="28" {...iconDefaults} {...props}>
      <path d="m12 3 6.5 4.5L16 19H8L5.5 7.5 12 3Z" />
      <path d="m5.5 7.5 6.5 4 6.5-4M12 11.5V19M8 19l4 2 4-2" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" width="24" height="24" {...iconDefaults} {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function CollectionIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" width="48" height="48" {...iconDefaults} {...props}>
      <rect x="4" y="5" width="7" height="7" rx="1.5" />
      <rect x="13" y="5" width="7" height="7" rx="1.5" />
      <rect x="4" y="14" width="7" height="5" rx="1.5" />
      <rect x="13" y="14" width="7" height="5" rx="1.5" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" width="26" height="26" {...iconDefaults} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function PackageIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" width="48" height="48" {...iconDefaults} {...props}>
      <path d="m5 8 7-4 7 4-7 4-7-4Z" />
      <path d="M5 8v8l7 4 7-4V8M12 12v8" />
    </svg>
  );
}

export function VarietyIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" width="28" height="28" {...iconDefaults} {...props}>
      <circle cx="8" cy="8" r="3" />
      <circle cx="16" cy="8" r="3" />
      <circle cx="8" cy="16" r="3" />
      <circle cx="16" cy="16" r="3" />
    </svg>
  );
}

export function SproutIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" width="28" height="28" {...iconDefaults} {...props}>
      <path d="M12 21v-9" />
      <path d="M12 13c-4.5 0-7-2.6-7-7 4.5 0 7 2.5 7 7ZM12 16c0-4.5 2.5-7 7-7 0 4.5-2.5 7-7 7Z" />
      <path d="M7 21h10" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" width="24" height="24" {...iconDefaults} {...props}>
      <path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4A8 8 0 1 1 20 11.6Z" />
      <path d="M9 8.5c.3 2.7 1.8 4.2 4.5 4.9l1.1-1.1 1.8.9c-.2 1.3-1 2-2.2 2-3.4-.3-6.4-3.2-6.7-6.6 0-1.1.7-2 1.7-2.2l.9 1.5L9 8.5Z" />
    </svg>
  );
}
