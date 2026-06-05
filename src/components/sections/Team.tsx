'use client'

import { AnimatedSection } from '@/components/ui/AnimatedSection'

const team = [
  { name: 'Kwame Asante', role: 'CEO & Founder', dept: 'Leadership', initials: 'KA' },
  { name: 'Adwoa Mensah', role: 'CTO', dept: 'Leadership', initials: 'AM' },
  { name: 'Yaw Osei', role: 'Head of Engineering', dept: 'Engineering', initials: 'YO' },
  { name: 'Akosua Dampare', role: 'Operations Director', dept: 'Operations', initials: 'AD' },
  { name: 'Kojo Addae', role: 'Lead Engineer', dept: 'Engineering', initials: 'KA' },
  { name: 'Esi Baidoo', role: 'Network Architect', dept: 'Engineering', initials: 'EB' },
  { name: 'Nana Kwesi', role: 'Support Lead', dept: 'Support', initials: 'NK' },
  { name: 'Ama Serwaa', role: 'Client Relations', dept: 'Support', initials: 'AS' },
]

export function Team() {
  return (
    <section id="team" className="py-24 lg:py-32 bg-ink text-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <AnimatedSection>
          <span className="inline-block text-[10px] font-mono tracking-[0.2em] uppercase text-gold mb-4">
            Our Team
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-display font-bold leading-[1.15] mb-4 max-w-2xl">
            Infrastructure Built by People Who Care
          </h2>
          <p className="text-white/50 max-w-xl mb-16 text-base leading-relaxed">
            We are a Ghana-based team building the infrastructure our country&apos;s businesses deserve.
          </p>
        </AnimatedSection>

        {/* Feature photo */}
        <AnimatedSection delay={100}>
          <div className="w-full aspect-[3/1] rounded-[4px] mb-16 bg-gradient-to-br from-gold/10 via-ink to-teal/10 border border-white/10 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gold/20 flex items-center justify-center">
                <span className="text-gold font-display text-2xl">A</span>
              </div>
              <p className="text-white/30 text-sm font-mono">AttoS Engineering Team · Accra Facility</p>
            </div>
          </div>
        </AnimatedSection>

        {/* Team grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <AnimatedSection key={i} delay={150 + i * 60}>
              <div className="group text-center">
                <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-200 group-hover:border-gold/40 group-hover:bg-gold/10">
                  <span className="text-white/60 group-hover:text-gold font-medium text-lg transition-colors">
                    {member.initials}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-white mb-0.5">{member.name}</h4>
                <p className="text-xs text-white/40">{member.role}</p>
                <span className="inline-block mt-1 text-[9px] font-mono tracking-widest uppercase text-white/20">
                  {member.dept}
                </span>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={400}>
          <p className="text-center text-white/40 text-sm mt-16 max-w-lg mx-auto leading-relaxed">
            We are a Ghana-based team building the infrastructure our country&apos;s businesses deserve.
            Every server we rack, every cable we run, every client we support — we do it here, for here.
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
