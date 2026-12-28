import { Link } from 'react-router-dom'
import { company } from '../data/company.js'
import './Careers.css'

export default function WorkplacePolicy() {
  return (
    <div className="page-shell careers-page">
      <header className="page-hero shell">
        <p className="page-kicker">Minor Group of Technologies</p>
        <h1 className="page-title">Remote workplace policy</h1>
        <p className="page-lead">At Minor Group of Technologies, we work remotely. You can work from anywhere, collaborate across time zones, and build your skills as you solve real problems for clients. We measure progress by the results we deliver together.</p>
      </header>
      <section className="shell careers-contact">
        <h2>Where and when we work</h2>
        <p>Choose a place where you can focus and stay connected. Plan your day around the deadlines and shared meeting times you agree on with your team. If a change in your availability affects a handoff, let your teammates know early.</p>
      </section>
      <section className="shell careers-contact">
        <h2>How we collaborate across time zones</h2>
        <p>Write down key decisions and share progress where the team can find it. When handing off work, include a link to the latest version, what changed, and what needs attention next. That way, a teammate can pick it up even while you are offline.</p>
      </section>
      <section className="shell careers-contact">
        <h2>How we learn and measure progress</h2>
        <p>Agree on what a successful result looks like before starting a project. Share early drafts, ask for feedback, and try new approaches. At delivery, review the quality of the work, whether it met the agreed goals, and what the team can improve next time.</p>
      </section>
      <section className="shell careers-contact">
        <h2>Considering a role?</h2>
        <p><Link to="/careers">Explore open positions</Link> or <a href={`mailto:${company.careersEmail}`}>email our team</a> to ask about meeting times and collaboration for a specific role.</p>
      </section>
    </div>
  )
}
