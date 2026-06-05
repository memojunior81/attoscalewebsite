'use client'

import { AnimatedSection } from '@/components/ui/AnimatedSection'

const stories = [
  {
    industry: 'Education',
    location: 'Accra, Ghana',
    challenge: 'A private school with 2,000+ students needed to digitise records and reduce end-of-term report generation time.',
    solution: 'Migrated student records to AttoS managed hosting with automated backup.',
    outcome: 'Report generation time reduced from 3 days to 4 hours. Zero data loss in 18 months.',
    quote: '"We went from dreading term end to celebrating it."',
  },
  {
    industry: 'Healthcare',
    location: 'Kumasi, Ghana',
    challenge: 'A regional hospital lost critical patient data twice due to local hardware failure.',
    solution: 'Switched to AttoS backup & recovery with daily encrypted snapshots.',
    outcome: 'Zero data loss during two subsequent hardware failures. Recovery under 30 minutes.',
    quote: '"Our patients\' records are finally safe."',
  },
  {
    industry: 'Fintech',
    location: 'Accra, Ghana',
    challenge: 'A mobile money platform needed guaranteed uptime during peak transaction periods.',
    solution: 'Colocated core servers at AttoS with redundant power and connectivity.',
    outcome: '99.9% uptime achieved during three consecutive peak seasons.',
    quote: '"AttoS made reliability our competitive advantage."',
  },
]

export function Stories() {
  return (
    <section className="py-24 lg:py-32 bg-surface-alt">
      <div className="max-w-[1400px] mx-auto px-6">
        <AnimatedSection>
          <span className="inline-block text-[10px] font-mono tracking-[0.2em] uppercase text-gold mb-4">
            Customer Stories
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-display font-bold text-ink leading-[1.15] mb-4 max-w-2xl">
            Real Results from Real Clients
          </h2>
          <p className="text-ink-mute max-w-xl mb-16 text-base leading-relaxed">
            Ghanaian organisations trust us with their most critical data. Here is what
            happens when infrastructure works.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {stories.map((story, i) => (
            <AnimatedSection key={i} delay={i * 100}>
              <div className="bg-white border border-border rounded-[4px] p-8 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[10px] font-mono tracking-[0.15em] uppercase px-2 py-1 bg-gold-pale text-gold rounded-[2px]">
                    {story.industry}
                  </span>
                  <span className="text-[11px] text-ink-mute">{story.location}</span>
                </div>

                <div className="space-y-4 flex-1">
                  <div>
                    <h4 className="text-[10px] font-mono tracking-widest uppercase text-ink-mute/60 mb-1">Challenge</h4>
                    <p className="text-sm text-ink-soft leading-relaxed">{story.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono tracking-widest uppercase text-ink-mute/60 mb-1">Solution</h4>
                    <p className="text-sm text-ink-soft leading-relaxed">{story.solution}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono tracking-widest uppercase text-ink-mute/60 mb-1">Outcome</h4>
                    <p className="text-sm text-ink-soft leading-relaxed font-medium">{story.outcome}</p>
                  </div>
                </div>

                <blockquote className="mt-6 pt-4 border-t border-border text-sm text-ink italic font-display">
                  {story.quote}
                </blockquote>

                <a href="#" className="mt-4 text-sm font-medium text-gold hover:text-gold/80 transition-colors inline-flex items-center gap-1">
                  Read Full Story →
                </a>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
