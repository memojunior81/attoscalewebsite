'use client'

import { Server, Building2, Globe, Wrench, Shield, Activity } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const services = [
  {
    icon: Server,
    title: 'Managed Data Hosting',
    desc: 'Fully managed storage, access, and security for your critical business data — without needing your own infrastructure team.',
    color: 'teal',
  },
  {
    icon: Building2,
    title: 'Colocation Services',
    desc: 'House your own servers in our certified, climate-controlled data centre with guaranteed power, cooling, and connectivity.',
    color: 'gold',
  },
  {
    icon: Globe,
    title: 'Connectivity',
    desc: 'Carrier-grade internet connectivity with multiple redundant paths, ensuring your business is always reachable.',
    color: 'teal',
  },
  {
    icon: Wrench,
    title: 'Remote Hands',
    desc: 'Need a cable re-routed or a server rebooted? Our on-site engineers act as your hands inside the facility — anytime.',
    color: 'gold',
  },
  {
    icon: Shield,
    title: 'Backup & Recovery',
    desc: 'Automated, encrypted backups with defined recovery time objectives. Test your recovery. Know your data is safe.',
    color: 'teal',
  },
  {
    icon: Activity,
    title: 'Monitoring & Support',
    desc: 'Round-the-clock monitoring of your infrastructure with rapid response by engineers who know your setup.',
    color: 'gold',
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <AnimatedSection>
          <span className="inline-block text-[10px] font-mono tracking-[0.2em] uppercase text-gold mb-4">
            Our Services
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-display font-bold text-ink leading-[1.15] mb-4 max-w-2xl">
            Enterprise-Grade Infrastructure Services
          </h2>
          <p className="text-ink-mute max-w-xl mb-16 text-base leading-relaxed">
            From managed hosting to full colocation, every service is designed for
            organisations that demand reliability, security, and local support.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <AnimatedSection key={i} delay={i * 80}>
              <div className="group relative bg-white border border-border rounded-[4px] p-8 transition-all duration-200 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_8px_32px_rgba(10,13,20,0.08)] cursor-pointer">
                <div
                  className={`w-12 h-12 flex items-center justify-center rounded-[4px] mb-5 transition-colors ${
                    service.color === 'gold'
                      ? 'bg-gold-pale text-gold group-hover:bg-gold-soft'
                      : 'bg-teal-pale text-teal group-hover:bg-teal-soft'
                  }`}
                >
                  <service.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-ink mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-ink-mute leading-relaxed mb-4">
                  {service.desc}
                </p>
                <a
                  href="#"
                  className="text-sm font-medium text-ink-soft group-hover:text-gold transition-colors inline-flex items-center gap-1"
                >
                  Learn More →
                </a>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
