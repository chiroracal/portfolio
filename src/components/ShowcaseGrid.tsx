import Flagship from '@/components/Flagship'

export default function ShowcaseGrid() {
  return (
    <section className="pgrid ktools" aria-labelledby="showcase-title">
      <header className="pgrid__head ktools__head">
        <div className="ktools__head-copy">
          <span className="pgrid__eyebrow">Illustrative work</span>
          <h1 className="pgrid__title" id="showcase-title">A clear view of practical VA support.</h1>
          <p className="pgrid__lede">Browse conceptual workflows for lead, appointment, inbox, communication, sales and administrative support.</p>
        </div>
      </header>
      <div className="home__glass ktools__glass">
        <Flagship eyebrow="Illustrative workflow collection" />
      </div>
    </section>
  )
}
