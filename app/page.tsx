"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { CheckCircle, FileText, Shield, BarChart2, Award, BookOpen, Coins } from "lucide-react"
import { FloatingElements3D } from "@/components/3d-floating-elements"
import { AnimatedHero } from "@/components/animated-hero"

export default function LandingPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading RECHK...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white py-20 px-4 md:px-8 min-h-screen flex items-center overflow-hidden">
        <FloatingElements3D />
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Analyze and Improve Your Research Papers with AI
              </h1>
              <p className="text-lg mb-8 text-slate-300 leading-relaxed">
                RECHK uses advanced AI to analyze your academic papers, detect plagiarism, identify AI-generated
                content, and provide actionable recommendations to improve your chances of publication.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/signup"
                  className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 border-2 border-blue-600 text-white font-medium py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                >
                  <span className="flex items-center justify-center">
                    Get Started Free
                    <svg
                      className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </Link>
                <Link
                  href="/pricing"
                  className="group bg-transparent border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white font-medium py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                >
                  View Pricing
                </Link>
              </div>

              {/* Credit Info */}
              <div className="mt-8 p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <Coins className="h-5 w-5 text-yellow-400" />
                  <span className="text-sm font-medium text-white">Credit-Based Pricing</span>
                </div>
                <p className="text-xs text-slate-300">
                  Pay only for what you use. 1 credit = basic analysis, 1.5 credits = analysis with DPI files. New users
                  get 2 free trial credits!
                </p>
              </div>
            </div>
            <div className="relative">
              <AnimatedHero />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 md:px-8 bg-white relative overflow-hidden">
        <FloatingElements3D />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Comprehensive Analysis Tools</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Our platform provides a suite of tools designed to help researchers and academics improve their papers and
              maintain academic integrity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Plagiarism Detection",
                description:
                  "Advanced algorithms identify potential plagiarism and provide similarity scores to help you maintain academic integrity.",
                gradient: "from-blue-500 to-blue-600",
              },
              {
                icon: BarChart2,
                title: "AI Content Detection",
                description:
                  "Identify AI-generated content in your papers to ensure authenticity and compliance with academic standards.",
                gradient: "from-indigo-500 to-indigo-600",
              },
              {
                icon: FileText,
                title: "Structure Analysis",
                description:
                  "Get insights into your paper's structure, including section detection, word count analysis, and formatting recommendations.",
                gradient: "from-cyan-500 to-cyan-600",
              },
              {
                icon: Award,
                title: "Publication Readiness",
                description:
                  "Receive a comprehensive publishability score and targeted recommendations to improve your chances of acceptance.",
                gradient: "from-emerald-500 to-emerald-600",
              },
              {
                icon: BookOpen,
                title: "Journal-Specific Analysis",
                description:
                  "Target specific journal tiers (Q1-Q4) and receive customized analysis based on the standards of your target publication.",
                gradient: "from-purple-500 to-purple-600",
              },
              {
                icon: Coins,
                title: "Flexible Credit System",
                description:
                  "Pay only for what you use with our credit-based pricing. No subscriptions, no hidden fees.",
                gradient: "from-amber-500 to-amber-600",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <div
                  className={`bg-gradient-to-r ${feature.gradient} rounded-full w-14 h-14 flex items-center justify-center mb-6`}
                >
                  <feature.icon className="text-white w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview Section */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-br from-slate-100 to-blue-100 relative overflow-hidden">
        <FloatingElements3D />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Choose the plan that fits your research needs. All plans include the same powerful analysis features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                name: "Starter",
                credits: 10,
                price: 99,
                ideal: "Students",
                color: "from-green-500 to-green-600",
              },
              {
                name: "Standard",
                credits: 50,
                price: 399,
                ideal: "Researchers",
                color: "from-blue-500 to-blue-600",
                popular: true,
              },
              {
                name: "Pro",
                credits: 150,
                price: 999,
                ideal: "Faculty",
                color: "from-purple-500 to-purple-600",
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-8 transform hover:scale-105 transition-all duration-300 ${
                  plan.popular ? "ring-2 ring-blue-500 ring-opacity-50" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center">
                  <div
                    className={`bg-gradient-to-r ${plan.color} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4`}
                  >
                    <Coins className="text-white w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">{plan.name}</h3>
                  <p className="text-slate-600 text-sm mb-4">Ideal for {plan.ideal}</p>
                  <div className="text-3xl font-bold text-slate-800 mb-1">₹{plan.price}</div>
                  <div className="text-sm text-slate-500 mb-6">{plan.credits} credits</div>
                  <Link
                    href="/pricing"
                    className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 inline-block text-center ${
                      plan.popular
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-800"
                    }`}
                  >
                    Choose Plan
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/pricing" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
              View all pricing options
              <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 md:px-8 bg-white relative overflow-hidden">
        <FloatingElements3D />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">How RECHK Works</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Our simple three-step process helps you improve your research papers quickly and effectively.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Upload Your Paper",
                description:
                  "Upload your research paper in PDF, DOC, or DOCX format. Optionally include supplementary materials for comprehensive analysis.",
                gradient: "from-blue-500 to-blue-600",
              },
              {
                step: "2",
                title: "Credits Deducted",
                description:
                  "Credits are automatically deducted based on analysis type (1 credit for basic, 1.5 for DPI analysis). Our AI analyzes your paper comprehensively.",
                gradient: "from-indigo-500 to-indigo-600",
              },
              {
                step: "3",
                title: "Improve & Submit",
                description:
                  "Use our actionable recommendations to improve your paper's quality, structure, and originality before submission.",
                gradient: "from-cyan-500 to-cyan-600",
              },
            ].map((step, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20 text-center transform hover:scale-105 transition-all duration-300"
              >
                <div
                  className={`bg-gradient-to-r ${step.gradient} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6`}
                >
                  <span className="text-white text-2xl font-bold">{step.step}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
                <p className="text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-br from-slate-100 to-blue-100 relative overflow-hidden">
        <FloatingElements3D />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">What Researchers Say</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Join thousands of researchers who have improved their papers with RECHK.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Jane Doe",
                role: "Professor of Computer Science",
                initials: "JD",
                testimonial:
                  "RECHK's credit system is perfect for my research needs. I only pay for what I use, and the analysis quality is exceptional.",
                gradient: "from-blue-500 to-blue-600",
                starColor: "text-blue-500",
              },
              {
                name: "Dr. Michael Smith",
                role: "Research Scientist",
                initials: "MS",
                testimonial:
                  "The AI content detection feature saved my career. The credit-based pricing makes it affordable for regular use.",
                gradient: "from-indigo-500 to-indigo-600",
                starColor: "text-indigo-500",
              },
              {
                name: "Dr. Lisa Park",
                role: "PhD Candidate",
                initials: "LP",
                testimonial:
                  "As a student, the flexible pricing is amazing. I can buy credits when I need them without monthly commitments.",
                gradient: "from-cyan-500 to-cyan-600",
                starColor: "text-cyan-500",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20 transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div
                    className={`bg-gradient-to-r ${testimonial.gradient} rounded-full w-12 h-12 flex items-center justify-center mr-4`}
                  >
                    <span className="text-white font-bold">{testimonial.initials}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{testimonial.name}</h4>
                    <p className="text-sm text-slate-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-slate-600 mb-4">{testimonial.testimonial}</p>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <CheckCircle key={i} className={`${testimonial.starColor} w-5 h-5 mr-1`} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden">
        <FloatingElements3D />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Improve Your Research Papers?</h2>
          <p className="text-lg mb-8 text-slate-300 max-w-2xl mx-auto">
            Join thousands of researchers who use RECHK to analyze, improve, and increase the chances of their papers
            being published. Start with 2 free trial credits!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 border-2 border-blue-600 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Sign Up & Get 2 Free Credits
            </Link>
            <Link
              href="/pricing"
              className="bg-transparent border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              View Pricing Plans
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">RECHK</h3>
              <p className="text-slate-300 mb-4">
                Advanced research paper analysis powered by AI with flexible credit-based pricing.
              </p>
              <div className="flex space-x-4">
                {[
                  "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z",
                  "M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84",
                  "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
                ].map((path, index) => (
                  <a key={index} href="#" className="text-slate-300 hover:text-blue-400 transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d={path} clipRule="evenodd" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
            {[
              {
                title: "Product",
                links: ["Features", "Pricing", "API", "Integrations"],
              },
              {
                title: "Resources",
                links: ["Documentation", "Guides", "Blog", "Support"],
              },
              {
                title: "Company",
                links: ["About", "Careers", "Privacy Policy", "Terms of Service"],
              },
            ].map((section, index) => (
              <div key={index}>
                <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href="#" className="text-slate-300 hover:text-blue-400 transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-700 mt-12 pt-8 text-center text-slate-400">
            <p>&copy; {new Date().getFullYear()} RECHK. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
