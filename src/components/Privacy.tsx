import { ArrowLeft } from '@/components/slab'
import { useNavigate } from 'react-router-dom'
import { profile } from '@/data/profile'

/**
 * Privacy information for this portfolio, based on the behavior in this repo.
 */
export default function Privacy() {
  const navigate = useNavigate()

  return (
    <main className="legal-page" aria-label="Privacy Policy">
      <div className="legal-page__card">
        <button
          className="legal-page__back"
          onClick={() => navigate('/')}
          aria-label="Back to home"
        >
          <ArrowLeft weight="bold" size={15} aria-hidden="true" />
          Back to home
        </button>

        <h1 className="legal-page__title">Privacy Policy</h1>
        <p className="legal-page__updated">Site privacy information</p>

        <div className="legal-page__body">
          <h2>Who this covers</h2>
          <p>This portfolio is maintained by Chero Racal and covers this website.</p>

          <h2>What is collected</h2>
          <p>The site stores your selected color theme in your browser. The contact form prepares an email addressed to Chero; if you send it, your email provider transmits the message. This project also supports an optional contact endpoint that may be configured by the site owner.</p>

          <h2>How it is used</h2>
          <p>Information you choose to send is used to respond to your inquiry. Your email provider handles the message you send. No analytics service is configured in this portfolio code.</p>

          <h2>How long it is kept</h2>
          <p>The theme preference remains in your browser until you clear this site’s local storage. For questions about an email you have sent, contact Chero at the address below.</p>

          <h2>Contact</h2>
          <p>
            Questions about this policy: <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
      </div>
    </main>
  )
}
