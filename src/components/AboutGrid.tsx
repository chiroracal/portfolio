import { ArrowUpRight, MapPin, Briefcase, EnvelopeSimple, Target, CalendarCheck, InstagramLogo, ChatCircleText } from '@/components/slab'
import { profile } from '@/data/profile'

/**
 * AboutGrid - the About view as a fixed viewport.
 *
 * One glass sheet, two columns: who you are on the left, the illustration
 * on the right. Sized to the panel, so nothing here scrolls.
 *
 * The left column is a ladder, not a paragraph block: one display statement,
 * one line of context, then the four areas of support offered.
 */

type Capability = {
  index: string
  title: string
  Icon: typeof Target
}

const CAPABILITIES: Capability[] = [
  {
    index: '01',
    title: 'Lead generation',
    Icon: Target,
  },
  {
    index: '02',
    title: 'Appointment setting',
    Icon: CalendarCheck,
  },
  {
    index: '03',
    title: 'Instagram DM management',
    Icon: InstagramLogo,
  },
  {
    index: '04',
    title: 'Client communication, sales support and administration',
    Icon: ChatCircleText,
  },
]

export default function AboutGrid() {
  return (
    <section className="pgrid agrid" aria-labelledby="about-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">About</span>
        <h1 className="pgrid__title" id="about-title">
          {`Hi, I’m ${profile.firstName}.`}
        </h1>
        <p className="pgrid__lede">
          I support lead generation, appointment setting and client communication.
        </p>
      </header>

      <div className="home__glass agrid__glass">
        <div className="agrid__copy">
          <p className="agrid__lead">
            Thoughtful support keeps client conversations moving.
            <span> I help teams stay focused on the next step.</span>
          </p>

          <p className="agrid__note">
            As a Filipino Virtual Assistant, I support businesses with lead generation,
            appointment setting, Instagram DMs, client communication, sales support and
            administration. I bring a people-first approach to everyday follow-up and
            keeping work organized.
          </p>

          <ul className="agrid__caps" role="list">
            {CAPABILITIES.map((c) => (
              <li
                key={c.index}
                className="agrid__cap"
                style={{ gridTemplateColumns: 'calc(var(--tile) + var(--overlap)) minmax(0, 1fr) auto' }}
              >
                <span className="agrid__cap-marks">
                  <span className="agrid__mark">
                    <c.Icon size={18} weight="duotone" aria-hidden="true" />
                  </span>
                </span>
                <span className="agrid__cap-title">{c.title}</span>
                <span className="agrid__cap-index" aria-hidden="true">
                  {c.index}
                </span>
              </li>
            ))}
          </ul>

          {/* One plate, two cells sharing a mark / title / meta anatomy. */}
          <div className="agrid__bar">
            <span className="agrid__cell">
              <span className="agrid__cell-mark agrid__cell-mark--img">
                <Briefcase size={18} weight="duotone" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">Virtual Assistant</span>
                <span className="agrid__cell-meta">Services and support</span>
              </span>
            </span>

            <span className="agrid__cell">
              <span className="agrid__cell-mark">
                <MapPin size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">{profile.location}</span>
                <span className="agrid__cell-meta">Professional background</span>
              </span>
            </span>

            <a className="agrid__cell agrid__cell--wide" href={`mailto:${profile.email}`}>
              <span className="agrid__cell-mark agrid__cell-mark--plain">
                <EnvelopeSimple size={18} weight="duotone" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">{profile.email}</span>
                <span className="agrid__cell-meta">Email Chero</span>
              </span>
              <ArrowUpRight className="agrid__cell-go" size={15} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="agrid__portrait agrid__portrait--editorial">
          <span className="agrid__portrait-kicker">PEOPLE FIRST <ArrowUpRight size={12} weight="bold" aria-hidden="true" /></span>
          <span className="agrid__portrait-monogram" aria-hidden="true">CR<span>.</span></span>
          <span className="agrid__portrait-asterisk" aria-hidden="true">✳</span>
          <img
            src={profile.hero.portraitSrc}
            alt={profile.hero.portraitAlt}
            loading="eager"
            decoding="async"
            width={1254}
            height={1254}
          />
          <span className="agrid__portrait-caption" aria-hidden="true">Chero Racal&nbsp; / &nbsp;01</span>
        </div>
      </div>
    </section>
  )
}
