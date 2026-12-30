import type { CSSProperties } from 'react'
import {
  MagnetStraight,
  Timer,
  Trophy,
  CheckCircle,
  MagnifyingGlass,
  CalendarCheck,
  InstagramLogo,
  ChatCircleText,
  Handshake,
  ClipboardText,
  type Icon,
} from '@/components/slab'
import Autopilot from '@/components/Autopilot'

type Stage = { index: string; label: string; body: string; Icon: Icon; chips: string[] }
const STAGES: Stage[] = [
  { index: '01', label: 'Understand', body: 'Clarify the request, priorities and agreed next steps.', Icon: MagnetStraight, chips: ['Scope', 'Context', 'Priorities'] },
  { index: '02', label: 'Support', body: 'Handle agreed outreach, inbox, scheduling or admin tasks.', Icon: Timer, chips: ['Follow-up', 'Coordination', 'Organization'] },
  { index: '03', label: 'Update', body: 'Share task status and note open questions or handoffs.', Icon: Trophy, chips: ['Status', 'Notes', 'Handoff'] },
]

type Service = { index: string; title: string; description: string; chip: string; Icon: Icon; bullets: string[] }
const SERVICES: Service[] = [
  { index: '01', title: 'Lead Generation', description: 'Research, organize and prepare prospect information for outreach.', chip: 'Prospecting support', Icon: MagnifyingGlass, bullets: ['Prospect research', 'Lead list organization', 'Follow-up tracking'] },
  { index: '02', title: 'Appointment Setting', description: 'Coordinate booking requests and appointment follow-ups.', chip: 'Scheduling support', Icon: CalendarCheck, bullets: ['Booking coordination', 'Calendar updates', 'Appointment reminders'] },
  { index: '03', title: 'Instagram DM Management', description: 'Keep incoming Instagram conversations organized and moving.', chip: 'Inbox support', Icon: InstagramLogo, bullets: ['Message organization', 'Routine replies as agreed', 'Escalation notes'] },
  { index: '04', title: 'Client Communication', description: 'Support day-to-day client messages, updates and follow-ups.', chip: 'Communication support', Icon: ChatCircleText, bullets: ['Message drafting', 'Follow-up reminders', 'Clear handoff notes'] },
  { index: '05', title: 'Sales Support', description: 'Help keep outreach tasks and sales conversations organized.', chip: 'Sales coordination', Icon: Handshake, bullets: ['Outreach preparation', 'Conversation tracking', 'Next-step organization'] },
  { index: '06', title: 'Administrative Support', description: 'Assist with recurring tasks, records and document organization.', chip: 'Day-to-day admin', Icon: ClipboardText, bullets: ['Records and files', 'Task list upkeep', 'Routine coordination'] },
]

function ServiceMark({ Icon: ServiceIcon }: { Icon: Icon }) {
  return <span className="bento__logos" aria-hidden="true"><span className="bento__logo"><ServiceIcon size={20} weight="duotone" /></span></span>
}

export default function ServicesGrid() {
  return (
    <section className="pgrid sgrid" aria-labelledby="services-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Services</span>
        <h1 className="pgrid__title" id="services-title">Practical Virtual Assistant support.</h1>
        <p className="pgrid__lede">Support for leads, conversations, appointments and everyday administration.</p>
      </header>

      <div className="home__glass sgrid__glass">
        <div className="sgrid__method" aria-labelledby="method-title">
          <div className="sgrid__method-copy">
            <span className="sgrid__method-eyebrow">Working rhythm</span>
            <h2 className="sgrid__method-title" id="method-title">Clear, practical support.</h2>
            <p className="sgrid__method-sub">We align on the task, handle the agreed work and keep the next steps visible.</p>
          </div>
          <ol className="sgrid__stages" role="list">
            {STAGES.map((stage, i) => {
              const StageIcon = stage.Icon
              return (
                <li key={stage.index} className="sgrid__stage" style={{ '--i': i } as CSSProperties}>
                  <span className="sgrid__stage-ghost" aria-hidden="true">{stage.index}</span>
                  <span className="sgrid__stage-icon" aria-hidden="true"><StageIcon size={22} weight="duotone" /></span>
                  <h3 className="sgrid__stage-label">{stage.label}.</h3>
                  <p className="sgrid__stage-body">{stage.body}</p>
                  <ul className="sgrid__stage-chips" role="list" aria-label={`${stage.label} tasks`}>
                    {stage.chips.map((chip) => <li key={chip} className="sgrid__stage-chip">{chip}</li>)}
                  </ul>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="sgrid__offers">
          <div className="sgrid__offers-head">
            <h2 className="sgrid__offers-title">Services I can support.</h2>
            <p className="sgrid__offers-sub">Choose the areas that fit your current needs.</p>
          </div>
          <ul className="bento sgrid__services" role="list">
            {SERVICES.map((service) => (
              <li key={service.title} className="bento__card sgrid__service">
                <span className="bento__head">
                  <span className="sgrid__service-top">
                    <ServiceMark Icon={service.Icon} />
                    <span className="sgrid__service-index" aria-hidden="true">{service.index} / 06</span>
                  </span>
                  <span className="bento__title">{service.title}</span>
                  <span className="bento__desc">{service.description}</span>
                </span>
                <span className="sgrid__chip" aria-hidden="true">{service.chip}</span>
                <ul className="sgrid__bullets" role="list">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="sgrid__bullet"><CheckCircle size={15} weight="duotone" aria-hidden="true" /><span>{bullet}</span></li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div className="sgrid__flow">
          <header className="sgrid__flow-head">
            <div className="sgrid__flow-copy">
              <span className="sgrid__flow-eyebrow">Illustrative sample</span>
              <h2 className="sgrid__flow-title">Lead follow-up workflow</h2>
              <p className="sgrid__flow-sub">A conceptual example of inquiry review, follow-up and appointment coordination. It does not represent client data or a measured result.</p>
            </div>
          </header>
          <div className="sgrid__flow-main"><Autopilot compact maxScale={1.08} /></div>
        </div>
      </div>
    </section>
  )
}
