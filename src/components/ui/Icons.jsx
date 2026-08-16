// Minimal hand-authored line-icon set (no external icon library required).
// Consistent 24x24 viewBox, stroke-based, currentColor.

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

function Icon({ children, className = 'h-5 w-5' }) {
  return (
    <svg {...base} className={className}>
      {children}
    </svg>
  )
}

export const FormIcon = (p) => (
  <Icon {...p}>
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="M8 8h8M8 12h8M8 16h5" />
  </Icon>
)

export const DatabaseIcon = (p) => (
  <Icon {...p}>
    <ellipse cx="12" cy="5.5" rx="8" ry="3" />
    <path d="M4 5.5V18c0 1.66 3.58 3 8 3s8-1.34 8-3V5.5" />
    <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
  </Icon>
)

export const MessageIcon = (p) => (
  <Icon {...p}>
    <path d="M4 4h16v12H8l-4 4V4Z" />
    <path d="M8 9h8M8 12h5" />
  </Icon>
)

export const CalendarIcon = (p) => (
  <Icon {...p}>
    <rect x="3.5" y="4.5" width="17" height="16" rx="2" />
    <path d="M3.5 9.5h17M8 3v3M16 3v3" />
    <path d="M8 14h2M14 14h2M8 17h2M14 17h2" />
  </Icon>
)

export const PipelineIcon = (p) => (
  <Icon {...p}>
    <path d="M3 6h18M3 6l5 6v7l4 2v-9l5-6" />
  </Icon>
)

export const UsersIcon = (p) => (
  <Icon {...p}>
    <circle cx="9" cy="8" r="3.25" />
    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
    <circle cx="17.5" cy="8.5" r="2.5" />
    <path d="M21 20c0-2.7-1.7-5-4-5.8" />
  </Icon>
)

export const BotIcon = (p) => (
  <Icon {...p}>
    <rect x="4" y="8" width="16" height="12" rx="2.5" />
    <path d="M12 8V4M9 4h6" />
    <circle cx="9" cy="14" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="15" cy="14" r="1.15" fill="currentColor" stroke="none" />
    <path d="M9 17.5c1 .8 5 .8 6 0" />
  </Icon>
)

export const WorkflowIcon = (p) => (
  <Icon {...p}>
    <rect x="3.5" y="4" width="6" height="6" rx="1.5" />
    <rect x="14.5" y="4" width="6" height="6" rx="1.5" />
    <rect x="9" y="14" width="6" height="6" rx="1.5" />
    <path d="M6.5 10v2a2 2 0 0 0 2 2H9M17.5 10v2a2 2 0 0 1-2 2h-.5" />
  </Icon>
)

export const PlugIcon = (p) => (
  <Icon {...p}>
    <path d="M9 3v5M15 3v5M6 8h12l-1.2 6.2A5 5 0 0 1 11.9 18h-.8a5 5 0 0 1-4.9-4.8L6 8Z" />
    <path d="M12 18v3" />
  </Icon>
)

export const CheckIcon = (p) => (
  <Icon {...p}>
    <path d="M5 13l4.5 4.5L19 7" />
  </Icon>
)

export const ArrowRightIcon = (p) => (
  <Icon {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
)

export const ChevronDownIcon = (p) => (
  <Icon {...p}>
    <path d="M6 9l6 6 6-6" />
  </Icon>
)

export const SearchIcon = (p) => (
  <Icon {...p}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M20 20l-4.8-4.8" />
  </Icon>
)

export const CompassIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M14.8 9.2 12.9 14a1 1 0 0 1-1.4 1.4L9.2 14.8a1 1 0 0 1-.4-.4l1.9-4.8a1 1 0 0 1 .5-.5l4.8-1.9a1 1 0 0 1 .8 1Z" />
  </Icon>
)

export const LayersIcon = (p) => (
  <Icon {...p}>
    <path d="M12 3l8.5 4.5L12 12 3.5 7.5 12 3Z" />
    <path d="M3.5 12 12 16.5 20.5 12" />
    <path d="M3.5 16.5 12 21l8.5-4.5" />
  </Icon>
)

export const HammerIcon = (p) => (
  <Icon {...p}>
    <path d="M14.5 6.5 18 3l3 3-3.5 3.5" />
    <path d="M15.5 8.5 5 19H3v-2L13.5 6.5Z" />
  </Icon>
)

export const TuneIcon = (p) => (
  <Icon {...p}>
    <path d="M4 6h16M4 12h16M4 18h16" />
    <circle cx="9" cy="6" r="2" fill="white" />
    <circle cx="16" cy="12" r="2" fill="white" />
    <circle cx="8" cy="18" r="2" fill="white" />
  </Icon>
)

export const ClockAlertIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2.5 2.5" />
    <path d="M9 3h6" />
  </Icon>
)

export const InboxIcon = (p) => (
  <Icon {...p}>
    <path d="M3.5 12h4l1.7 3h5.6l1.7-3h4" />
    <path d="M6 5h12l2.5 7v6a1.5 1.5 0 0 1-1.5 1.5h-14A1.5 1.5 0 0 1 3.5 18v-6L6 5Z" />
  </Icon>
)

export const ForgottenIcon = (p) => (
  <Icon {...p}>
    <path d="M12 4a8 8 0 1 0 5.7 13.6" />
    <path d="M12 8v4.5l3 1.5" />
    <path d="M17 3l3 3M20 3l-3 3" />
  </Icon>
)

export const BellIcon = (p) => (
  <Icon {...p}>
    <path d="M6 9a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 13 6 9Z" />
    <path d="M10 19a2 2 0 0 0 4 0" />
  </Icon>
)

export const HandoffIcon = (p) => (
  <Icon {...p}>
    <circle cx="6.5" cy="8" r="2.5" />
    <circle cx="17.5" cy="16" r="2.5" />
    <path d="M6.5 10.5V13a3 3 0 0 0 3 3H12M17.5 13.5V11a3 3 0 0 0-3-3h-2.5" />
    <path d="m9.5 8 2 2-2 2M14.5 16l-2-2 2-2" />
  </Icon>
)

export const HomeIcon = (p) => (
  <Icon {...p}>
    <path d="M4 11.5 12 4l8 7.5" />
    <path d="M6 10v9.5h12V10" />
    <path d="M10 19.5v-5h4v5" />
  </Icon>
)

export const DumbbellIcon = (p) => (
  <Icon {...p}>
    <path d="M4 9v6M2.5 10.5v3" />
    <path d="M20 9v6M21.5 10.5v3" />
    <path d="M7 12h10" />
    <path d="M6.5 8.5v7M17.5 8.5v7" />
  </Icon>
)

export const KeyIcon = (p) => (
  <Icon {...p}>
    <circle cx="8" cy="15" r="4" />
    <path d="M11 12l8-8M16 7l2 2M19 4l1.5 1.5" />
  </Icon>
)

export const BriefcaseIcon = (p) => (
  <Icon {...p}>
    <rect x="3" y="7.5" width="18" height="12" rx="2" />
    <path d="M8 7.5V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5" />
    <path d="M3 12.5h18" />
  </Icon>
)

export const MegaphoneIcon = (p) => (
  <Icon {...p}>
    <path d="M3 10v4a1 1 0 0 0 1 1h2l1 4h2l-1-4h1l9 4V6l-9 4H4a1 1 0 0 0-1 1Z" />
  </Icon>
)

export const CompassTargetIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.25" />
    <circle cx="12" cy="12" r="0.75" fill="currentColor" />
  </Icon>
)

export const WrenchIcon = (p) => (
  <Icon {...p}>
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2-2Z" />
  </Icon>
)

export const StoreIcon = (p) => (
  <Icon {...p}>
    <path d="M4 4h16l1.5 5H2.5L4 4Z" />
    <path d="M3.5 9v10h17V9" />
    <path d="M9.5 19v-5h5v5" />
  </Icon>
)

export const SparkIcon = (p) => (
  <Icon {...p}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
  </Icon>
)

export const ShieldIcon = (p) => (
  <Icon {...p}>
    <path d="M12 3.5 19 6.5V11.5C19 16 16 19.2 12 20.5C8 19.2 5 16 5 11.5V6.5L12 3.5Z" />
    <path d="M9 12l2 2 4-4" />
  </Icon>
)

export const GrowIcon = (p) => (
  <Icon {...p}>
    <path d="M4 19h16" />
    <path d="M7 19v-5M12 19V9M17 19v-9" />
    <path d="M14 5l3-2 3 2" />
  </Icon>
)

export const PhoneIcon = (p) => (
  <Icon {...p}>
    <rect x="7" y="3" width="10" height="18" rx="2" />
    <path d="M11 18h2" />
  </Icon>
)

export const MailIcon = (p) => (
  <Icon {...p}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="m4 6.5 8 6.5 8-6.5" />
  </Icon>
)

export const ClipboardIcon = (p) => (
  <Icon {...p}>
    <rect x="6" y="4.5" width="12" height="16" rx="2" />
    <path d="M9 4.5V3.8A1.8 1.8 0 0 1 10.8 2h2.4A1.8 1.8 0 0 1 15 3.8v.7" />
    <path d="M9 11h6M9 14.5h6M9 18h4" />
  </Icon>
)

export const RepeatIcon = (p) => (
  <Icon {...p}>
    <path d="M4 12a8 8 0 0 1 13.6-5.7L20 8" />
    <path d="M20 3v5h-5" />
    <path d="M20 12a8 8 0 0 1-13.6 5.7L4 16" />
    <path d="M4 21v-5h5" />
  </Icon>
)

export const StarIcon = (p) => (
  <Icon {...p}>
    <path d="M12 3.5l2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8-5.3 2.8 1-6-4.4-4.2 6-.9L12 3.5Z" />
  </Icon>
)

export const MenuIcon = (p) => (
  <Icon {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
)

export const XIcon = (p) => (
  <Icon {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Icon>
)
