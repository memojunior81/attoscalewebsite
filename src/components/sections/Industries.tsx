'use client'

import { AnimatedSection } from '@/components/ui/AnimatedSection'

const industries = [
  { name: 'Education', tag: 'Schools & Universities', color: 'teal' },
  { name: 'Healthcare', tag: 'Hospitals & Clinics', color: 'gold' },
  { name: 'Government', tag: 'Public Institutions', color: 'teal' },
  { name: 'Financial Services', tag: 'Banks & Fintechs', color: 'gold' },
  { name: 'NGOs', tag: 'Non-Governmental Organisations', color: 'teal' },
  { name: 'Telecoms & ISPs', tag: 'Connectivity Providers', color: 'gold' },
  { name: 'Technology', tag: 'Tech Companies & Startups', color: 'teal' },
  { name: 'Enterprises', tag: 'Large Corporations', color: 'gold' },
  { name: 'SMEs', tag: 'Small & Medium Businesses', color: 'teal' },
]

export function Industries() {
  return (
    <section id="industries" className="py-24 lg:py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <AnimatedSection>
          <span className="inline-block text-[10px] font-mono tracking-[0.2em] uppercase text-gold mb-4">
            Industries
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-display font-bold text-ink leading-[1.15] mb-4 max-w-2xl">
            Purpose-Built for Every Sector
          </h2>
          <p className="text-ink-mute max-w-xl mb-16 text-base leading-relaxed">
            From a school in Kumasi to a bank in Accra — our infrastructure adapts to
            the compliance, scale, and sensitivity needs of your industry.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {industries.map((ind, i) => (
            <AnimatedSection key={i} delay={i * 60}>
              <div className="group border border-border rounded-[4px] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_8px_24px_rgba(10,13,20,0.06)] cursor-pointer">
                <span
                  className={`inline-block text-[10px] font-mono tracking-[0.15em] uppercase px-2.5 py-1 rounded-[2px] mb-3 ${
                    ind.color === 'gold'
                      ? 'bg-gold-soft text-[#8A6020]'
                      : 'bg-teal-soft text-[#0A5A4E]'
                  }`}
                >
                  {ind.name}
                </span>
                <h3 className="text-base font-semibold text-ink mb-1">{ind.tag}</h3>
                <p className="text-sm text-ink-mute leading-relaxed">
                  Specialised infrastructure and compliance for {ind.name.toLowerCase()} organisations.
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
