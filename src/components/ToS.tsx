import { ArrowLeft } from '@/components/slab'
import { useNavigate } from 'react-router-dom'
import { profile } from '@/data/profile'

/**
 * Public note for visitors while no separate service terms are published.
 */
export default function ToS() {
  const navigate = useNavigate()

  return (
    <main className="legal-page" aria-label="Terms of Service">
      <div className="legal-page__card">
        <button
          className="legal-page__back"
          onClick={() => navigate('/')}
          aria-label="Back to home"
        >
          <ArrowLeft weight="bold" size={15} aria-hidden="true" />
          Back to home
        </button>

        <h1 className="legal-page__title">Terms of Service</h1>
        <p className="legal-page__updated">Service information</p>

        <div className="legal-page__body">
          <h2>Using this site</h2>
          <p>This site provides information about Chero Racal’s Virtual Assistant services and contact details.</p>

          <h2>Work and payment</h2>
          <p>No separate service terms or pricing schedule are published here. Discuss scope, schedule, fees and delivery expectations directly before starting work.</p>

          <h2>Ownership</h2>
          <p>Information and illustrative workflow samples on this site are for portfolio presentation. Any ownership or usage terms for commissioned work should be agreed directly before the work begins.</p>

          <h2>Liability</h2>
          <p>This page is an informational summary and does not set out a complete service contract.</p>

          <h2>Contact</h2>
          <p>
            Questions about these terms: <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
      </div>
    </main>
  )
}
