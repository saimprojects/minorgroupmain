import { Link } from 'react-router-dom'
import { company } from '../../data/company.js'

export default function ShippingPolicy() {
  return (
    <div className="legal-page">
      <section className="legal-hero shell">
        <nav className="detail-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to="/legal">Legal</Link><span aria-hidden="true">/</span>
          <span aria-current="page">Shipping &amp; Digital Delivery Policy</span>
        </nav>
        <p className="page-kicker">Digital services</p>
        <h1 className="page-title">Shipping &amp; Digital Delivery Policy</h1>
        <p className="legal-date">Last updated January 1, 2027</p>
      </section>
      <div className="shell max-w-4xl py-12 space-y-10">
        <section>
          <h2 className="text-2xl font-bold mb-3">Do you ship physical products?</h2>
          <p>Minor Group of Technologies delivers software, creative work and online services digitally. We do not ship physical goods. There are no shipping fees, couriers or parcel tracking numbers.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold mb-3">How will I receive my order?</h2>
          <p>We use the email address or project workspace you agree on with our team. Depending on your order, you may receive a download link, a repository invitation, access to an online account or confirmation that we have deployed your website or application.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold mb-3">When will my work be ready?</h2>
          <p>Check your proposal, order confirmation or service agreement for the delivery date or activation schedule. Custom projects may arrive in stages. Changes to the scope, missing files or pending approvals can affect a milestone. Contact your project lead if you need an updated estimate.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold mb-3">What if my delivery is late or inaccessible?</h2>
          <p>Check your spam folder and project workspace. If the agreed date has passed or a link does not work, email <a className="underline break-words" href={`mailto:${company.email}`}>{company.email}</a> with your project name, invoice or order reference and a description of the issue. Please leave out passwords and payment card details.</p>
          <p className="mt-4">For cancellations, returns and refund requests, see our <Link className="underline" to="/refund">Refund &amp; Return Policy</Link>.</p>
        </section>
      </div>
    </div>
  )
}
