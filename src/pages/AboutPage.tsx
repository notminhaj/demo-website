import './AboutPage.css'

interface TeamMember {
  name: string
  role: string
}

interface FaqItem {
  question: string
  answer: string
}

const TEAM: TeamMember[] = [
  { name: 'Maya Chen', role: 'Product Lead' },
  { name: 'Diego Alvarez', role: 'Frontend Engineer' },
  { name: 'Priya Nair', role: 'Data & Reliability' },
]

const FAQS: FaqItem[] = [
  {
    question: 'Is this real weather data?',
    answer:
      'Yes. Forecasts and current conditions come live from the Open-Meteo API, and radar imagery comes from RainViewer. Nothing here is mocked or pre-recorded.',
  },
  {
    question: 'Do I need an API key to use this?',
    answer:
      'No. Open-Meteo and RainViewer both offer free, keyless access for non-commercial use, which is what makes a demo like this possible without any account setup.',
  },
  {
    question: 'Can I reuse this project as a starting point?',
    answer:
      'Absolutely. SkyCast is intended as a reference build for a small, realistic weather dashboard, so feel free to fork it and adapt the pages and components.',
  },
]

function initials(name: string): string {
  return name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
}

function AboutPage() {
  return (
    <main className="about-page">
      <div className="container about-page__content">
        <header className="about-page__intro">
          <h1 className="about-page__title">About SkyCast</h1>
          <p className="about-page__lead">
            SkyCast is a demo weather dashboard built to show what a clean, modern
            forecast experience can look like using free, keyless public data. It is
            not a commercial product — just a reference implementation for a
            dashboard, forecast, and radar view.
          </p>
        </header>

        <section className="about-page__section" aria-labelledby="data-sources-heading">
          <h2 id="data-sources-heading" className="about-page__heading">
            Data sources
          </h2>
          <div className="about-page__cards">
            <div className="about-page__card">
              <h3 className="about-page__card-title">Open-Meteo</h3>
              <p className="about-page__card-body">
                Powers current conditions, the five-day forecast, and location search
                (geocoding) throughout the site.
              </p>
            </div>
            <div className="about-page__card">
              <h3 className="about-page__card-title">RainViewer</h3>
              <p className="about-page__card-body">
                Supplies the animated precipitation radar tiles shown on the Radar
                page.
              </p>
            </div>
          </div>
        </section>

        <section className="about-page__section" aria-labelledby="team-heading">
          <h2 id="team-heading" className="about-page__heading">
            Team
          </h2>
          <div className="about-page__cards about-page__cards--team">
            {TEAM.map((member) => (
              <div className="about-page__card about-page__team-card" key={member.name}>
                <span className="about-page__avatar" aria-hidden="true">
                  {initials(member.name)}
                </span>
                <p className="about-page__team-name">{member.name}</p>
                <p className="about-page__team-role">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about-page__section" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="about-page__heading">
            FAQ
          </h2>
          <div className="about-page__card about-page__faq">
            {FAQS.map((item) => (
              <div className="about-page__faq-item" key={item.question}>
                <p className="about-page__faq-question">{item.question}</p>
                <p className="about-page__faq-answer">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default AboutPage
