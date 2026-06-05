'use client'

import { BookOpen, FileText, HelpCircle, BookMarked, Newspaper, FileCheck } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const resources = [
  { icon: BookOpen, title: 'Blog', desc: 'Industry articles on data sovereignty, infrastructure trends, and Ghana ICT sector analysis.', tag: 'gold' },
  { icon: FileText, title: 'Guides', desc: 'How-to guides: choosing a data centre, understanding colocation, backup strategies for SMEs.', tag: 'teal' },
  { icon: HelpCircle, title: 'FAQs', desc: 'Common questions answered. Reduces support load and builds pre-sales confidence.', tag: 'gold' },
  { icon: BookMarked, title: 'Documentation', desc: 'Technical documentation for current clients. Gated — requires portal login.', tag: 'teal' },
  { icon: FileCheck, title: 'Case Studies', desc: 'Long-form client success stories with data, quotes, and measurable outcomes.', tag: 'gold' },
  { icon: Newspaper, title: 'News', desc: 'Company updates, expansions, certifications, and partnerships.', tag: 'teal' },
]

export function Resources() {
  return (
    <section id="resources" className="py-24 lg:py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <AnimatedSection>
          <span className="inline-block text-[10px] font-mono tracking-[0.2em] uppercase text-gold mb-4">
            Resource Centre
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-display font-bold text-ink leading-[1.15] mb-4 max-w-2xl">
            Learn, Plan, Decide
          </h2>
          <p className="text-ink-mute max-w-xl mb-16 text-base leading-relaxed">
            Guides, articles, and resources to help you make informed infrastructure decisions.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {resources.map((r, i) => (
            <AnimatedSection key={i} delay={i * 80}>
              <a href="#" className="block group border border-border rounded-[4px] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_8px_24px_rgba(10,13,20,0.06)]">
                <div className={`w-10 h-10 flex items-center justify-center rounded-[4px] mb-4 ${
                  r.tag === 'gold' ? 'bg-gold-pale text-gold' : 'bg-teal-pale text-teal'
                }`}>
                  <r.icon className="w-4 h-4" />
                </div>
                <h3 className="text-base font-semibold text-ink mb-1.5 group-hover:text-gold transition-colors">{r.title}</h3>
                <p className="text-sm text-ink-mute leading-relaxed">{r.desc}</p>
              </a>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
