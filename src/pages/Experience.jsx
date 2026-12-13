import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, Calendar, MapPin, ChevronDown, ChevronUp,
  ArrowUpRight, Sparkles, TrendingUp, Users, CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Experience() {
  const [expandedId, setExpandedId] = useState('truefoundry');

  const experiences = [
    {
      id: 'truefoundry',
      company: 'TrueFoundry',
      role: 'Senior Software Development Engineer in Test (SDET)',
      type: 'Full-time · Founding QA team',
      period: 'April 2026 – Present',
      location: 'Bengaluru, India (remote)',
      logo: 'TF',
      color: 'cyan',
      current: true,
      highlights: [
        'Own quality for an AI platform that enterprises use to run LLMs, AI agents and ML models in production on Kubernetes',
        'AI gateway: test model routing, fallbacks, rate limiting, budgets and guardrails across OpenAI, Anthropic, Bedrock and self-hosted models, plus load and performance tests for latency and throughput',
        'Build evaluation checks for LLM and agent outputs, covering response quality, tool calls and regressions between model versions',
        'Validate end-to-end agent workflows, including MCP server and tool integrations',
        'Test model deployments, autoscaling and GPU workloads across AWS, GCP and Azure clusters',
        'Built UI and API automation in Playwright and Pytest, wired into CI/CD as release quality gates; own release sign-off'
      ],
      tech: ['Playwright', 'Pytest', 'Python', 'TypeScript', 'Kubernetes', 'Docker', 'REST APIs', 'Grafana', 'CI/CD'],
      metrics: [
        { label: 'Focus', value: 'AI / LLM Quality' },
        { label: 'Release', value: 'Sign-off Owner' }
      ]
    },
    {
      id: 'seldon',
      company: 'Seldon',
      role: 'Senior QA Automation Engineer / Founding Lead QA',
      type: 'Full-time · Founding QA',
      period: 'July 2024 – March 2026',
      location: 'Remote (UK company)',
      logo: 'S',
      color: 'violet',
      highlights: [
        'Joined as the sole QA engineer and built the QA function from scratch: QA vision, test strategy, processes and release quality gates',
        'Single owner of product quality across Kubernetes-based ML platforms, core services, SDKs, Kafka workflows and deployment pipelines',
        'Designed Playwright and Pytest automation frameworks, reaching 75% UI automation coverage across a multi-component ML platform',
        'Implemented API mocking and test isolation, improving test reliability and CI stability; integrated automation into Jenkins and GitHub Actions',
        'Introduced Xray for test management with dashboards and quality reporting; acted as Scrum Master',
        'Seldon was acquired by TrueFoundry, and I moved across with the platform'
      ],
      tech: ['Playwright', 'Pytest', 'Cypress', 'Kubernetes', 'Kafka', 'GitHub Actions', 'Jenkins', 'Xray', 'Grafana'],
      metrics: [
        { label: 'UI Coverage', value: '75%' },
        { label: 'QA Function', value: '0 → Full' }
      ]
    },
    {
      id: 'kula',
      company: 'Kula',
      role: 'Senior QA Engineer',
      type: 'Full-time · Founding QA team',
      period: 'January 2024 – April 2024',
      location: 'Chennai, India',
      logo: 'K',
      color: 'emerald',
      highlights: [
        'Second founding QA engineer at a SaaS recruitment startup',
        'Owned release sign-off for weekly deployments, with authority to block production releases',
        'Built and expanded Cypress and JavaScript automation for critical user journeys, plus a sanity suite to stabilise frequent releases',
        'Reduced release time by 30% and improved test coverage from 40% to 65%'
      ],
      tech: ['Cypress', 'JavaScript', 'API Testing', 'UI Testing', 'CI/CD'],
      metrics: [
        { label: 'Release Time', value: '-30%' },
        { label: 'Coverage', value: '40% → 65%' }
      ]
    },
    {
      id: 'everstage',
      company: 'Everstage',
      role: 'QA Engineer II',
      type: 'Full-time · Founding QA',
      period: 'December 2022 – December 2023',
      location: 'Chennai, India',
      logo: 'E',
      color: 'amber',
      highlights: [
        'Part of a 3-member founding QA team that built automation frameworks from zero for two products',
        'Grew automation coverage from 0% to 70% across two stacks: Cypress with JavaScript, and Playwright with Python',
        'Reduced production issues by 45%',
        'Mentored 5 junior QA engineers and reviewed their test cases, automation code and bug reports'
      ],
      tech: ['Playwright', 'Python', 'Cypress', 'JavaScript', 'API Testing', 'CI/CD'],
      metrics: [
        { label: 'Coverage', value: '0 → 70%' },
        { label: 'Production Issues', value: '-45%' }
      ]
    },
    {
      id: 'simplilearn',
      company: 'Simplilearn',
      role: 'SDET 3',
      type: 'Full-time',
      period: 'March 2022 – December 2022',
      location: 'Bengaluru, India',
      logo: 'SL',
      color: 'blue',
      highlights: [
        'Owned end-to-end quality for a core product module, including UI, backend workflows and cart and checkout flows',
        'Led automation in Cypress and JavaScript, scaling the existing framework; owned release testing and sign-off',
        'Reduced production incidents by 55%, expanded regression coverage by 65% and cut regression run time by 50%',
        'Mentored and guided 9 QA and SDET engineers'
      ],
      tech: ['Cypress', 'JavaScript', 'Docker', 'API Testing', 'CI/CD'],
      metrics: [
        { label: 'Production Incidents', value: '-55%' },
        { label: 'Regression Time', value: '-50%' }
      ]
    },
    {
      id: 'pickyourtrail',
      company: 'Pickyourtrail',
      role: 'Quality Assurance Engineer',
      type: 'Full-time · Built QA from scratch',
      period: 'March 2021 – March 2022',
      location: 'Chennai, India',
      logo: 'P',
      color: 'rose',
      highlights: [
        'Built the QA function from scratch at a travel-tech startup, in a 3-member QA team supporting 25 to 30 developers',
        'Core QA owner for the company\'s first iOS and Android app launch, from design testing to release sign-off',
        'Built and scaled web automation in Playwright and Python, with sanity, regression and E2E suites',
        'Reached 60% regression coverage and reduced regression run time by 45%'
      ],
      tech: ['Playwright', 'Python', 'Mobile Testing', 'E2E Testing', 'CI/CD'],
      metrics: [
        { label: 'Regression Coverage', value: '60%' },
        { label: 'Regression Time', value: '-45%' }
      ]
    },
    {
      id: 'amazon',
      company: 'Amazon',
      role: 'QA Engineer (Alexa & Devices)',
      type: 'Full-time',
      period: 'October 2018 – March 2021',
      location: 'Chennai, India',
      logo: 'A',
      color: 'orange',
      highlights: [
        'Manual and automated testing on Alexa features across audio, video, localisation and mobile platforms',
        'Contributed to automation with Selenium and TestNG; built 30+ automated test scripts',
        'Executed 200+ test cases per sprint and improved testing efficiency by 30%',
        'Worked with 50+ developers across 3 locations'
      ],
      tech: ['Selenium', 'TestNG', 'Java', 'Manual Testing'],
      metrics: [
        { label: 'Test Cases/Sprint', value: '200+' },
        { label: 'Efficiency', value: '+30%' }
      ]
    }
  ];

  const colorClasses = {
    cyan: { bg: 'bg-cyan-500', light: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/30' },
    violet: { bg: 'bg-violet-500', light: 'bg-violet-500/10', text: 'text-violet-400', border: 'border-violet-500/30' },
    emerald: { bg: 'bg-emerald-500', light: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
    amber: { bg: 'bg-amber-500', light: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
    blue: { bg: 'bg-blue-500', light: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30' },
    rose: { bg: 'bg-rose-500', light: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/30' },
    orange: { bg: 'bg-orange-500', light: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/30' }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950/20" />
        
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 right-20 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Professional <span className="text-violet-400">Journey</span>
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              8 years of building quality systems across startups and enterprises,
              from Alexa at Amazon to AI and ML platforms at Seldon and TrueFoundry.
            </p>

            {/* Quick stats */}
            <div className="flex flex-wrap justify-center gap-8 mt-12">
              {[
                { label: 'Years Experience', value: '8' },
                { label: 'Companies', value: '7' },
                { label: 'QA Functions Built', value: '3' },
                { label: 'Engineers Mentored', value: '14' }
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-slate-500 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-800 hidden md:block" />

            <div className="space-y-8">
              {experiences.map((exp, idx) => {
                const colors = colorClasses[exp.color];
                const isExpanded = expandedId === exp.id;

                return (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative"
                  >
                    {/* Timeline dot */}
                    <div className={`absolute left-8 -translate-x-1/2 w-4 h-4 rounded-full ${colors.bg} border-4 border-slate-950 hidden md:block z-10`} />

                    <div 
                      className={`ml-0 md:ml-16 rounded-2xl border transition-all duration-300 cursor-pointer
                        ${isExpanded ? `${colors.border} bg-slate-900/80` : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'}`}
                      onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                    >
                      {/* Header */}
                      <div className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4">
                            <div className={`w-14 h-14 rounded-xl ${colors.light} flex items-center justify-center flex-shrink-0`}>
                              <span className={`text-xl font-bold ${colors.text}`}>{exp.logo}</span>
                            </div>
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="text-xl font-semibold text-white">{exp.role}</h3>
                                {exp.current && (
                                  <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                                    Current
                                  </Badge>
                                )}
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <Building2 className="w-4 h-4 text-slate-500" />
                                <span className="text-slate-300">{exp.company}</span>
                                <span className="text-slate-600">·</span>
                                <span className="text-slate-500 text-sm">{exp.type}</span>
                              </div>
                              <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5" />
                                  {exp.period}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3.5 h-3.5" />
                                  {exp.location}
                                </span>
                              </div>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon" className="text-slate-500 flex-shrink-0">
                            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                          </Button>
                        </div>

                        {/* Metrics preview */}
                        <div className="flex flex-wrap gap-3 mt-4">
                          {exp.metrics.map((metric, mIdx) => (
                            <div key={mIdx} className="px-3 py-1.5 rounded-lg bg-slate-800/50 text-sm">
                              <span className="text-slate-400">{metric.label}:</span>
                              <span className={`ml-1.5 font-semibold ${colors.text}`}>{metric.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Expanded content */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-6 border-t border-slate-800 pt-6">
                              <h4 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">
                                Key Achievements
                              </h4>
                              <ul className="space-y-3">
                                {exp.highlights.map((highlight, hIdx) => (
                                  <motion.li
                                    key={hIdx}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: hIdx * 0.05 }}
                                    className="flex items-start gap-3 text-slate-300"
                                  >
                                    <CheckCircle2 className={`w-5 h-5 ${colors.text} flex-shrink-0 mt-0.5`} />
                                    <span>{highlight}</span>
                                  </motion.li>
                                ))}
                              </ul>

                              <h4 className="text-sm font-medium text-slate-400 uppercase tracking-wider mt-6 mb-3">
                                Technologies Used
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {exp.tech.map((tech, tIdx) => (
                                  <Badge 
                                    key={tIdx}
                                    variant="secondary"
                                    className="bg-slate-800 text-slate-300 border-slate-700"
                                  >
                                    {tech}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Education</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                <span className="text-xl font-bold text-blue-400">🎓</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">Bachelor of Engineering</h3>
                <p className="text-slate-300">Electrical, Electronics and Communications Engineering · 2014 – 2018</p>
                <p className="text-slate-500 mt-1">Agni College of Technology</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
