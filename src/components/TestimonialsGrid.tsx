import { Quotes, ArrowUpRight, EnvelopeSimple } from '@/components/slab'
import { profile } from '@/data/profile'

export default function TestimonialsGrid() {
  return (
    <section className="pgrid tgrid" aria-labelledby="testimonials-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Client feedback</span>
        <h1 className="pgrid__title" id="testimonials-title">Work speaks through real feedback.</h1>
        <p className="pgrid__lede">No client testimonials are currently published on this site.</p>
      </header>

      <div className="home__glass tgrid__glass">
        <div className="tgrid__reel">
          <div className="tgrid__stage" role="status">
            <div className="tgrid__empty">
              <span className="tgrid__empty-mark"><Quotes size={30} weight="fill" aria-hidden="true" /></span>
              <h2>Client feedback</h2>
              <p>Testimonials are not included unless there is real feedback to share.</p>
            </div>
          </div>
        </div>

        <div className="tgrid__ledger">
          <div className="tgrid__ledger-head">
            <h2 className="tgrid__ledger-title">Services Chero supports.</h2>
            <p className="tgrid__ledger-sub">Explore the work areas or get in touch to discuss a request.</p>
          </div>
          <ul className="tgrid__clients" role="list">
            {[
              'Lead Generation',
              'Appointment Setting',
              'Instagram DM Management',
              'Client Communication',
              'Sales Support',
              'Administrative Support',
            ].map((service, index) => (
              <li key={service} className="tgrid__client">
                <span className="tgrid__client-ghost" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <span className="tgrid__client-mark" aria-hidden="true"><Quotes size={18} weight="duotone" /></span>
                <span className="tgrid__client-body">
                  <span className="tgrid__client-head"><span className="tgrid__client-name">{service}</span></span>
                  <span className="tgrid__client-daily">A service area, not a client case study or performance claim.</span>
                </span>
              </li>
            ))}
          </ul>
          <a className="tgrid__contact" href={`mailto:${profile.email}`}>
            <EnvelopeSimple size={16} aria-hidden="true" />
            Email Chero
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
