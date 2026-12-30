import { useState } from 'react'
import { ArrowSquareOut, CalendarCheck, ChatCircleText, ClipboardText, InstagramLogo, MagnifyingGlass, Handshake, type Icon } from '@/components/slab'
import { profile } from '@/data/profile'

type Workflow = { title: string; Icon: Icon; steps: string[] }
const WORKFLOWS: Workflow[] = [
  { title: 'Lead Generation', Icon: MagnifyingGlass, steps: ['Review a prospecting request', 'Organize lead details for review', 'Note the agreed follow-up task'] },
  { title: 'Appointment Setting', Icon: CalendarCheck, steps: ['Review availability and request', 'Coordinate a booking time', 'Record the appointment follow-up'] },
  { title: 'Instagram DM Management', Icon: InstagramLogo, steps: ['Review incoming conversation', 'Prepare a response as agreed', 'Note questions needing a handoff'] },
  { title: 'Client Communication', Icon: ChatCircleText, steps: ['Check the conversation context', 'Prepare a clear update', 'Track open questions and next steps'] },
  { title: 'Sales Support', Icon: Handshake, steps: ['Organize outreach preparation', 'Keep conversation notes current', 'Track the next agreed action'] },
  { title: 'Administrative Support', Icon: ClipboardText, steps: ['Sort documents and task notes', 'Update an agreed task list', 'Record handoff details'] },
]

export default function Flagship({ eyebrow = 'Illustrative work' }: { eyebrow?: string }) {
  const [active, setActive] = useState(0)
  const workflow = WORKFLOWS[active]
  const WorkflowIcon = workflow.Icon

  return (
    <section className="flagship" aria-labelledby="flagship-heading">
      <header className="flagship__header">
        <span className="flagship__eyebrow">{eyebrow}</span>
        <h2 className="flagship__title" id="flagship-heading">Illustrative VA workflows</h2>
        <p className="flagship__desc">Conceptual examples of common support tasks. These screens contain no client data and do not claim completed client work or measured outcomes.</p>
        <a className="flagship__cta" href={`mailto:${profile.email}`}>
          Discuss your needs
          <ArrowSquareOut weight="bold" size={16} aria-hidden="true" />
        </a>
      </header>

      <div className="flagship__showcase">
        <div className="flagship__device" aria-label={`Illustrative workflow: ${workflow.title}`}>
          <div className="flagship__device-bar" aria-hidden="true">
            <span className="flagship__dot flagship__dot--red" />
            <span className="flagship__dot flagship__dot--amber" />
            <span className="flagship__dot flagship__dot--green" />
            <span className="flagship__device-url">
              <span className="flagship__device-url-host">illustrative.sample</span>
              <span className="flagship__device-url-path">/{workflow.title.toLowerCase().replace(/ /g, '-')}</span>
            </span>
          </div>
          <div className="flagship__device-screen">
            <div className="flagship__sample">
              <span className="flagship__sample-kicker">Illustrative workflow · no client data</span>
              <h3 className="flagship__sample-title"><WorkflowIcon size={24} weight="duotone" aria-hidden="true" />{workflow.title}</h3>
              <ol className="flagship__sample-steps">
                {workflow.steps.map((step, index) => (
                  <li key={step}>
                    <span className="flagship__sample-index">{String(index + 1).padStart(2, '0')}</span>
                    <span>{step}</span>
                    <span className="flagship__sample-state">Example task</span>
                  </li>
                ))}
              </ol>
              <p className="flagship__sample-note">Workflow details are agreed with each business and may differ from this concept.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flagship__panel">
        <div className="flagship__tabs" role="tablist" aria-label="Illustrative VA work categories">
          {WORKFLOWS.map((item, index) => {
            const TabIcon = item.Icon
            return (
              <button
                key={item.title}
                type="button"
                role="tab"
                id={`workflow-tab-${index}`}
                aria-selected={index === active}
                aria-controls="workflow-sample-panel"
                tabIndex={index === active ? 0 : -1}
                className={`flagship__tab${index === active ? ' is-active' : ''}`}
                onClick={() => setActive(index)}
              >
                <span className="flagship__tab-icon"><TabIcon size={16} weight="duotone" aria-hidden="true" /></span>
                <span>{item.title}</span>
              </button>
            )
          })}
        </div>
        <p className="flagship__caption" id="workflow-sample-panel" role="tabpanel" aria-labelledby={`workflow-tab-${active}`}>
          <strong>{workflow.title}:</strong> {workflow.steps.join(' · ')}. Illustrative sample only.
        </p>
      </div>
    </section>
  )
}
