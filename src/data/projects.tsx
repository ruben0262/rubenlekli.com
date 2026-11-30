import type { ReactNode } from 'react'

export type Project = {
  name: string
  role: string
  description: string
  tags: string[]
  href?: string
  linkLabel?: string
  logo: ReactNode
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

const FlowSolutionsLogo = (
  <svg viewBox="0 0 48 48" width="40" height="40" {...stroke} aria-hidden="true">
    <path d="M6 15c8-6 14 6 22 0s8-6 14-2" />
    <path d="M6 25c8-6 14 6 22 0s8-6 14-2" />
    <path d="M6 35c8-6 14 6 22 0s8-6 14-2" />
  </svg>
)

const LeadOpsLogo = (
  <svg viewBox="0 0 48 48" width="40" height="40" {...stroke} aria-hidden="true">
    <path d="M8 10h32L28 26v12l-8 4V26L8 10z" />
    <circle cx="24" cy="17" r="2.2" fill="currentColor" stroke="none" />
  </svg>
)

const MoriohLogo = (
  <svg viewBox="0 0 48 48" width="40" height="40" {...stroke} aria-hidden="true">
    <rect x="7" y="7" width="9" height="9" rx="1.5" fill="currentColor" stroke="none" opacity="0.9" />
    <rect x="19.5" y="7" width="9" height="9" rx="1.5" />
    <rect x="32" y="7" width="9" height="9" rx="1.5" fill="currentColor" stroke="none" opacity="0.35" />
    <rect x="7" y="19.5" width="9" height="9" rx="1.5" fill="currentColor" stroke="none" opacity="0.5" />
    <rect x="19.5" y="19.5" width="9" height="9" rx="1.5" fill="currentColor" stroke="none" opacity="0.9" />
    <rect x="32" y="19.5" width="9" height="9" rx="1.5" />
    <rect x="7" y="32" width="9" height="9" rx="1.5" />
    <rect x="19.5" y="32" width="9" height="9" rx="1.5" fill="currentColor" stroke="none" opacity="0.35" />
    <rect x="32" y="32" width="9" height="9" rx="1.5" fill="currentColor" stroke="none" opacity="0.7" />
  </svg>
)

const ScoutLogo = (
  <svg viewBox="0 0 48 48" width="40" height="40" {...stroke} aria-hidden="true">
    <circle cx="24" cy="24" r="17" />
    <circle cx="24" cy="24" r="10" opacity="0.5" />
    <path d="M24 24L36 12" />
    <circle cx="31" cy="30" r="2.2" fill="currentColor" stroke="none" />
  </svg>
)

const QuantLogo = (
  <svg viewBox="0 0 48 48" width="40" height="40" {...stroke} aria-hidden="true">
    <path d="M12 14v20M12 20h-4v8h4v-8h4v8h-4" />
    <path d="M26 8v28M26 14h-4v12h4V14h4v12h-4" />
    <path d="M40 20v20M40 26h-4v8h4v-8h4v8h-4" />
  </svg>
)

const PipelineLogo = (
  <svg viewBox="0 0 48 48" width="40" height="40" {...stroke} aria-hidden="true">
    <circle cx="10" cy="12" r="4" />
    <circle cx="38" cy="12" r="4" />
    <circle cx="24" cy="26" r="4" />
    <circle cx="24" cy="42" r="0.5" fill="currentColor" />
    <path d="M13 15l8 8M35 15l-8 8M24 30v9" />
  </svg>
)

export const projects: Project[] = [
  {
    name: 'FlowSolutions',
    role: 'Founder & Lead Developer',
    description:
      'Software and automation studio for teams with operational problems that need more than another spreadsheet. We build custom apps, automations, and practical AI tools that reduce manual work, connect existing systems, and make day-to-day operations easier to run.',
    tags: ['Custom software', 'Automation', 'AI tools'],
    href: 'https://flow-solutions.xyz',
    linkLabel: 'flow-solutions.xyz',
    logo: FlowSolutionsLogo,
  },
  {
    name: 'Mahoraga',
    role: 'Designer & Developer',
    description:
      'Job search that runs itself. Mahoraga reads LinkedIn, job boards, and company career pages, scores every new posting out of 10 for fit, and alerts you the moment a match goes live. Each role gets a CV and cover letter written for it, so you can apply in the first week, while hiring is still open.',
    tags: ['Data pipeline', 'Job matching', 'AI CVs', 'Alerts'],
    href: 'https://mahoraga.cc',
    linkLabel: 'mahoraga.cc',
    logo: PipelineLogo,
  },
  {
    name: 'Morioh Backtesting',
    role: 'Designer & Developer',
    description:
      'Free public backtesting platform for equities and digital assets. Test a single strategy, combine factors into a portfolio, and inspect the result with charts and validation checks that make overfitting harder to hide. Python engine, React front end, open for anyone to use.',
    tags: ['Python', 'FastAPI', 'React', 'Quant tooling'],
    href: 'https://moriohbacktests.rubenlekli.com',
    linkLabel: 'Try Morioh live',
    logo: MoriohLogo,
  },
  {
    name: 'Scout',
    role: 'Designer & Developer',
    description:
      'Alerts for second-hand finds. Save a Vinted or eBay search and Scout keeps checking it, then sends new matches in the app, by email, or on Telegram, so the good listings reach you before someone else refreshes the page.',
    tags: ['Marketplace monitoring', 'Alerts', 'Telegram'],
    href: 'https://scout.rubenlekli.com',
    linkLabel: 'Try Scout',
    logo: ScoutLogo,
  },
  {
    name: 'LeadOps',
    role: 'Lead Developer',
    description:
      'Lead qualification system for teams handling inbound messages across too many channels. It runs AI conversations across WhatsApp, Instagram, Messenger, Discord, Telegram, and Gmail, then keeps the sales team updated in real time from a Go backend.',
    tags: ['Go', 'AI agents', 'Multi-channel', 'Real-time'],
    href: 'https://leadops.flow-solutions.xyz',
    linkLabel: 'leadops.flow-solutions.xyz',
    logo: LeadOpsLogo,
  },
  {
    name: 'Quantitative Investing System',
    role: 'Designer & Developer',
    description:
      'My private research and execution stack for digital-asset strategies. It starts with alpha ideas, runs them through a custom Python backtester, walk-forward validation, portfolio construction, and bias checks, then tracks what is strong enough to trade live.',
    tags: ['Python', 'Systematic trading', 'Portfolio construction'],
    logo: QuantLogo,
  },
]
