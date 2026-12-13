import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Building2, Target, Wrench, TrendingUp,
  Sparkles, Shield, Zap, Layers, ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function CaseStudies() {
  const caseStudies = [
    {
      id: 'seldon',
      company: 'Seldon',
      title: 'Building QA from Zero for a Cloud-Native ML Platform',
      subtitle: 'Founding Lead QA · Jul 2024 – Mar 2026',
      color: 'violet',
      icon: Sparkles,
      context: 'Seldon is an ML deployment platform for deploying, scaling and monitoring machine learning models on Kubernetes, used by enterprise clients. Seldon was later acquired by TrueFoundry.',
      problem: 'As the company scaled, there was no dedicated QA function. Quality was ad-hoc, release confidence was low, and there was no systematic approach to testing the complex cloud-native, microservices architecture.',
      role: 'Joined as the sole QA engineer and Founding Lead QA to build the quality engineering function from scratch.',
      whatIDid: [
        'Defined the QA vision, test strategy, processes and release quality gates',
        'Built Playwright and Pytest automation frameworks for a Kafka-based, multi-component platform',
        'Implemented API mocking and test isolation, improving test reliability and CI stability',
        'Integrated automation into CI/CD pipelines in Jenkins and GitHub Actions',
        'Introduced Xray for test management, with dashboards and quality reporting',
        'Used Grafana dashboards to catch issues in production and test environments after release',
        'Single owner of product quality; also acted as Scrum Master'
      ],
      tools: ['Playwright', 'Pytest', 'Python', 'Kafka', 'Grafana', 'GitHub Actions', 'Jenkins', 'Kubernetes', 'Xray'],
      results: [
        { metric: '75%', label: 'UI automation coverage across the ML platform' },
        { metric: '0 → Full', label: 'QA function built with ownership, processes, and quality gates' },
      ],
      impact: 'Transformed quality from an afterthought into a core engineering capability, enabling faster, safer, and more scalable releases for enterprise ML deployments running in production.'
    },
    {
      id: 'everstage',
      company: 'Everstage',
      title: 'Founding QA: From Zero to 70% Coverage',
      subtitle: 'QA Engineer II · Founding Team Member',
      color: 'amber',
      icon: Target,
      context: 'Everstage is a commission management platform for sales teams. As an early-stage startup, the product was evolving rapidly with frequent releases and expanding feature scope.',
      problem: 'When I joined as part of the founding QA team, there was zero automation. Testing was entirely manual, which slowed down releases and allowed regressions to escape into production. The team needed a scalable quality system, not just more manual testing.',
      role: 'Founding QA team member responsible for establishing automation and quality processes.',
      whatIDid: [
        'Part of a 3-member founding QA team that built automation frameworks from zero for two products',
        'Worked across two stacks: Cypress with JavaScript, and Playwright with Python',
        'Designed and built sanity and regression automation suites from scratch',
        'Owned end-to-end quality for assigned product areas: test design, manual testing and automation',
        'Mentored 5 junior QA engineers and reviewed their test cases, automation code and bug reports'
      ],
      tools: ['Playwright', 'Python', 'Cypress', 'JavaScript', 'API Testing', 'CI/CD'],
      results: [
        { metric: '0 → 70%', label: 'Automation coverage across two stacks' },
        { metric: '45%', label: 'Fewer production issues' },
        { metric: '5', label: 'Junior QA engineers mentored' }
      ],
      impact: 'Transformed quality from a release bottleneck into a scalable engineering capability, enabling the company to move faster while significantly improving product stability and customer trust.'
    },
    {
      id: 'simplilearn',
      company: 'Simplilearn',
      title: 'Scaling Test Automation for a High-Traffic EdTech Platform',
      subtitle: 'SDET 3',
      color: 'blue',
      icon: TrendingUp,
      context: 'Simplilearn is a leading online learning platform serving millions of users worldwide across web, mobile, and API surfaces. The platform operates at high scale, making stability, performance, and release reliability business-critical.',
      problem: 'Regression testing was becoming a major bottleneck. Test execution was slow, coverage was inconsistent across critical flows, and production incidents were directly impacting learner experience and business metrics.',
      role: 'Senior SDET owning automation, quality and release readiness for a major product module.',
      whatIDid: [
        'Owned end-to-end quality for a core module, including UI, backend workflows and cart and checkout flows',
        'Tested payment flows: checkout, payment gateway and refunds',
        'Led automation in Cypress and JavaScript, scaling the existing framework',
        'Owned release testing and sign-off for the module and took part in cross-team release approvals',
        'Mentored and guided 9 QA and SDET engineers'
      ],
      tools: ['Cypress', 'JavaScript', 'Docker', 'API Testing', 'CI/CD'],
      results: [
        { metric: '+65%', label: 'Increase in regression coverage' },
        { metric: '50%', label: 'Faster regression execution time' },
        { metric: '55%', label: 'Fewer production incidents' }
      ],
      impact: 'Transformed QA from a release bottleneck into a scalable quality engine, enabling faster feature delivery while significantly improving platform stability and user trust.'
    },
    {
      id: 'pickyourtrail',
      company: 'Pickyourtrail',
      title: 'Owning QA for the First Mobile App Launch',
      subtitle: 'Quality Assurance Engineer · Built QA from scratch',
      color: 'rose',
      icon: Shield,
      context: 'Pickyourtrail is a travel-tech company preparing to launch its first mobile application to complement an existing web platform. This was a critical product milestone with direct impact on customer experience and business growth.',
      problem: 'The company had no existing mobile testing infrastructure, and web automation coverage was also limited. Launching a brand-new mobile app without a strong quality foundation posed high risk to brand trust and user retention.',
      role: 'Built the QA function from scratch in a 3-member QA team supporting 25 to 30 developers, and was core QA owner for the first mobile app launch.',
      whatIDid: [
        'Built and scaled web automation in Playwright and Python',
        'Owned quality for the first iOS and Android app launch, from design testing to release sign-off',
        'Built and maintained sanity, regression and E2E suites for critical user journeys',
        'Tested payment flows for travel bookings: checkout, payment gateway and refunds'
      ],
      tools: ['Playwright', 'Python', 'Mobile Testing', 'E2E Testing', 'CI/CD'],
      results: [
        { metric: '60%', label: 'Regression coverage' },
        { metric: '45%', label: 'Faster regression execution' },
        { metric: 'iOS + Android', label: 'First mobile app launch, led from design testing to sign-off' }
      ],
      impact: 'Delivered a successful first mobile launch while strengthening web quality, reducing regression risk, and raising release confidence across the product.'
    }
  ];

  const colorClasses = {
    violet: { bg: 'bg-violet-500', light: 'bg-violet-500/10', text: 'text-violet-400', border: 'border-violet-500/30', gradient: 'from-violet-600 to-purple-600' },
    amber: { bg: 'bg-amber-500', light: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30', gradient: 'from-amber-500 to-orange-500' },
    blue: { bg: 'bg-blue-500', light: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30', gradient: 'from-blue-500 to-cyan-500' },
    rose: { bg: 'bg-rose-500', light: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/30', gradient: 'from-rose-500 to-pink-500' }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950/20" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
              Case <span className="text-violet-400">Studies</span>
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Detailed breakdowns of how I've built quality systems, solved complex 
              challenges, and delivered measurable business impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="space-y-24">
            {caseStudies.map((study, idx) => {
              const colors = colorClasses[study.color];
              
              return (
                <motion.article
                  key={study.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  {/* Header */}
                  <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-xl ${colors.light} flex items-center justify-center`}>
                        <study.icon className={`w-6 h-6 ${colors.text}`} />
                      </div>
                      <div>
                        <Badge className={`${colors.light} ${colors.text} ${colors.border} border`}>
                          {study.company}
                        </Badge>
                      </div>
                    </div>
                    <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                      {study.title}
                    </h2>
                    <p className="text-slate-400">{study.subtitle}</p>
                  </div>

                  {/* Main content grid */}
                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left column - Context */}
                    <div className="lg:col-span-2 space-y-8">
                      {/* Context */}
                      <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                        <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                          <Building2 className="w-4 h-4" />
                          Context
                        </h3>
                        <p className="text-slate-300 leading-relaxed">{study.context}</p>
                      </div>

                      {/* Problem */}
                      <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                        <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                          <Target className="w-4 h-4" />
                          The Challenge
                        </h3>
                        <p className="text-slate-300 leading-relaxed">{study.problem}</p>
                      </div>

                      {/* What I Did */}
                      <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                        <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                          <Wrench className="w-4 h-4" />
                          What I Did
                        </h3>
                        <p className="text-slate-400 mb-4 text-sm italic">{study.role}</p>
                        <ul className="space-y-3">
                          {study.whatIDid.map((item, iIdx) => (
                            <li key={iIdx} className="flex items-start gap-3 text-slate-300">
                              <ChevronRight className={`w-5 h-5 ${colors.text} flex-shrink-0 mt-0.5`} />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tools */}
                      <div>
                        <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-3">
                          Technologies Used
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {study.tools.map((tool, tIdx) => (
                            <Badge 
                              key={tIdx}
                              variant="secondary"
                              className="bg-slate-800 text-slate-300 border-slate-700"
                            >
                              {tool}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right column - Results */}
                    <div className="space-y-6">
                      <div className={`p-6 rounded-2xl bg-gradient-to-br ${colors.gradient} bg-opacity-10 border ${colors.border}`}>
                        <h3 className="text-sm font-medium text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                          <TrendingUp className="w-4 h-4" />
                          Results & Impact
                        </h3>
                        <div className="space-y-6">
                          {study.results.map((result, rIdx) => (
                            <div key={rIdx} className="text-center">
                              <div className={`text-3xl lg:text-4xl font-bold text-white mb-1`}>
                                {result.metric}
                              </div>
                              <div className="text-slate-300 text-sm">{result.label}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                        <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-3">
                          Business Impact
                        </h3>
                        <p className="text-slate-300 text-sm leading-relaxed">{study.impact}</p>
                      </div>
                    </div>
                  </div>

                  {/* Separator */}
                  {idx < caseStudies.length - 1 && (
                    <div className="mt-24 border-t border-slate-800" />
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Ready for Your Next Quality Challenge
            </h2>
            <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
              Whether you're building your first QA function or scaling your existing 
              quality infrastructure, I'd love to hear about your challenges.
            </p>
            <Link to={createPageUrl('Contact')}>
              <Button size="lg" className="bg-violet-600 hover:bg-violet-700 text-white px-10 py-6 text-lg rounded-xl">
                Let's Talk
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
