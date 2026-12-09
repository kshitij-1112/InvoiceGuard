import { Link } from 'react-router-dom'

const workflowSteps = [
  {
    number: '01',
    title: 'Submit',
    description:
      'Suppliers submit structured invoice information and a supporting PDF.',
  },
  {
    number: '02',
    title: 'Verify',
    description:
      'The backend compares the invoice with purchase orders and goods receipts.',
  },
  {
    number: '03',
    title: 'Approve',
    description:
      'Verified invoices enter a controlled finance approval workflow.',
  },
  {
    number: '04',
    title: 'Track',
    description:
      'Authorised users monitor simulated payments, audit records and exceptions.',
  },
]

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Accounts payable control</p>
            <h1>Verify supplier invoices before payment approval.</h1>
            <p className="hero-description">
              InvoiceGuard connects purchase orders, goods received records and
              supplier invoices in one controlled workflow.
            </p>

            <div className="hero-actions">
              <Link className="button button-primary" to="/system-status">
                Check system status
              </Link>
              <a className="button button-secondary" href="#workflow">
                View workflow
              </a>
            </div>

            <p className="proof-line">
              Built for traceable decisions, clear exceptions and secure
              role-based access.
            </p>
          </div>

          <div className="workflow-preview" aria-label="Invoice workflow preview">
            <div className="preview-header">
              <div>
                <p className="preview-label">Invoice review</p>
                <p className="preview-title">INV-2026-0042</p>
              </div>
              <span className="status-badge status-pending">
                Pending verification
              </span>
            </div>

            <dl className="preview-details">
              <div>
                <dt>Supplier</dt>
                <dd>ABC Office Supplies</dd>
              </div>
              <div>
                <dt>Purchase order</dt>
                <dd>PO-2026-0018</dd>
              </div>
              <div>
                <dt>Invoice total</dt>
                <dd>₹48,500.00</dd>
              </div>
            </dl>

            <div className="match-list">
              <div className="match-item">
                <span className="match-icon match-icon-success">✓</span>
                <span>Supplier matches purchase order</span>
              </div>
              <div className="match-item">
                <span className="match-icon match-icon-success">✓</span>
                <span>Quantity covered by goods received</span>
              </div>
              <div className="match-item">
                <span className="match-icon match-icon-review">…</span>
                <span>Price and total verification in progress</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="workflow-section" id="workflow">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Controlled from submission to payment</p>
            <h2>A clear four-step workflow</h2>
            <p>
              Important financial rules remain in the backend, while automation
              coordinates notifications and operational follow-up.
            </p>
          </div>

          <div className="workflow-grid">
            {workflowSteps.map((step) => (
              <article className="workflow-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
