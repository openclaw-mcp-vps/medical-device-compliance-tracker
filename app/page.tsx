export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          FDA Compliance Made Simple
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Track FDA Medical Device<br />
          <span className="text-[#58a6ff]">Compliance Requirements</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Monitor FDA regulations, track compliance deadlines, and generate audit-ready documentation — all in one dashboard built for medical device teams.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Free Trial — $19/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">No credit card required to start. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
        {[
          { icon: '📋', title: 'Regulation Monitoring', desc: 'Automated alerts when FDA regulations change or new guidance is published.' },
          { icon: '⏰', title: 'Deadline Tracking', desc: 'Never miss a submission deadline with smart calendar reminders.' },
          { icon: '📄', title: 'Audit Documentation', desc: 'Generate 510(k), PMA, and QSR-ready documents in minutes.' }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-3">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple, Transparent Pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited compliance tasks',
              'Real-time FDA regulation alerts',
              'Audit-ready document generation',
              '510(k) & PMA deadline tracking',
              'Team collaboration (up to 5 users)',
              'Priority email support'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Which FDA regulations does this cover?',
              a: 'We cover 21 CFR Part 820 (QSR), 21 CFR Part 807 (510(k)), PMA requirements, UDI compliance, and MDR reporting deadlines. Coverage is updated as FDA publishes new guidance.'
            },
            {
              q: 'Can I export documents for audits?',
              a: 'Yes. Generate and export compliance reports, gap analyses, and audit trails as PDF or Word documents, formatted to FDA submission standards.'
            },
            {
              q: 'Is my data secure and HIPAA-compliant?',
              a: 'All data is encrypted at rest and in transit. Our infrastructure is SOC 2 Type II certified and designed to meet HIPAA requirements for regulated industries.'
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        <p>&copy; {new Date().getFullYear()} Medical Device Compliance Tracker. All rights reserved.</p>
      </footer>
    </main>
  )
}
