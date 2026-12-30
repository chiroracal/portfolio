import type React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  FolderOpen,
  User,
  Robot,
  Stack,
  Quotes,
  MagnifyingGlass,
  CalendarCheck,
  InstagramLogo,
  ChatCircleText,
  Gear,
} from '@/components/slab'
import { gymFunnel, bookingFunnel, websiteFunnel } from '@/data/funnels'
import { aiStack, type StackNode } from '@/data/ai-stack'
import { profile } from '@/data/profile'

const thumbSrc = () => '/illustrative-workflow.svg'

const PROJECT_SHOTS = [gymFunnel[0], bookingFunnel[0], websiteFunnel[0], gymFunnel[1]].filter(Boolean)
const OFFERS = [
  { Icon: MagnifyingGlass, title: 'Lead generation', note: 'Prospect research and follow-up' },
  { Icon: CalendarCheck, title: 'Appointment setting', note: 'Booking coordination' },
  { Icon: InstagramLogo, title: 'Instagram DM management', note: 'Inbox and conversation support' },
  { Icon: ChatCircleText, title: 'Client communication', note: 'Clear, organized updates' },
  { Icon: Gear, title: 'Sales support', note: 'Outreach and follow-up tasks' },
  { Icon: FolderOpen, title: 'Administrative support', note: 'Day-to-day organization' },
] as const

const PHOTOS = [profile.avatarSrc, profile.avatarSrc, profile.avatarSrc]
const leaves = (node: StackNode): StackNode[] =>
  node.children?.length ? node.children.flatMap(leaves) : [node]
const AI_TOOLS = leaves(aiStack)

function CardHead({ Icon, title, desc }: { Icon: typeof FolderOpen; title: string; desc: string }) {
  return (
    <header className="bento__head">
      <span className="bento__label">
        <span className="bento__icon"><Icon size={20} weight="fill" aria-hidden="true" /></span>
        <h3 className="bento__title">{title}</h3>
      </span>
      <p className="bento__desc">{desc}</p>
      <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="bento__arrow" />
    </header>
  )
}

export default function HomeBento() {
  const half = Math.ceil(AI_TOOLS.length / 2)
  const toolRows = [AI_TOOLS.slice(0, half), AI_TOOLS.slice(half)]

  return (
    <nav className="bento" aria-label="Explore the portfolio">
      <Link to="/projects" className="bento__card bento__card--projects">
        <CardHead Icon={FolderOpen} title="Illustrative Workflows" desc="Conceptual samples of common VA tasks." />
        <div className="bento__media bento__reel" aria-hidden="true">
          <div className="bento__reel-track">
            {[...PROJECT_SHOTS, ...PROJECT_SHOTS].map((_, i) => (
              <span key={i} className="bento__shot"><img src={thumbSrc()} alt="" loading="lazy" decoding="async" /></span>
            ))}
          </div>
        </div>
      </Link>

      <Link to="/about" className="bento__card bento__card--about">
        <CardHead Icon={User} title="About" desc="Meet Chero, a Filipino Virtual Assistant." />
        <div className="bento__media bento__fan" aria-hidden="true">
          {PHOTOS.map((src, i) => (
            <span key={i} className="bento__photo" style={{ ['--i' as string]: i }}>
              <img src={src} alt="" loading="lazy" decoding="async" />
            </span>
          ))}
        </div>
      </Link>

      <Link to="/projects" className="bento__card bento__card--ai">
        <CardHead Icon={Robot} title="AI Tools" desc="ChatGPT, Claude, Gemini and Grok." />
        <div className="bento__media bento__chips" aria-hidden="true">
          {toolRows.map((row, r) => (
            <div key={r} className="bento__chip-row" data-dir={r ? 'right' : 'left'}>
              <div className="bento__chip-track">
                {[...row, ...row].map((node, i) => (
                  <span key={`${node.id}-${i}`} className="bento__chip">
                    <node.Icon size={15} weight="duotone" />{node.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Link>

      <Link to="/services" className="bento__card bento__card--creds">
        <CardHead Icon={Stack} title="Service Areas" desc="Six kinds of practical support." />
        <div className="bento__media bento__badge" aria-hidden="true">
          <span className="bento__badge-ring"><span className="bento__badge-count">06</span></span>
          <span className="bento__badge-tag"><Stack size={14} weight="fill" />Service areas</span>
        </div>
      </Link>

      <Link to="/services" className="bento__card bento__card--services">
        <CardHead Icon={Stack} title="Services" desc="Lead, client and administrative support." />
        <ul className="bento__media bento__offers" role="list">
          {OFFERS.map(({ Icon, title, note }, i) => (
            <li key={title} className="bento__offer" style={{ '--i': i } as React.CSSProperties}>
              <span className="bento__offer-tile"><Icon size={15} weight="duotone" aria-hidden="true" /></span>
              <span className="bento__offer-text">
                <span className="bento__offer-title">{title}</span>
                <span className="bento__offer-note">{note}</span>
              </span>
              <span className="bento__offer-num" aria-hidden="true">0{i + 1}</span>
            </li>
          ))}
        </ul>
      </Link>

      <Link to="/testimonials" className="bento__card bento__card--quotes">
        <CardHead Icon={Quotes} title="Client Feedback" desc="No testimonials are published here yet." />
        <div className="bento__media bento__reviews" aria-hidden="true">
          <div className="bento__reviews-track">
            <span className="bento__review">
              <span className="bento__review-top"><Quotes size={14} weight="fill" /><b>No testimonials published</b></span>
              <span className="bento__review-role">Client feedback will appear here when available.</span>
              <span className="bento__review-work">Explore services or get in touch.</span>
            </span>
          </div>
        </div>
      </Link>
    </nav>
  )
}
