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
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-300">Loading RECHK...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950 text-white py-20 px-4 md:px-8 min-h-screen flex items-center overflow-hidden">
        <FloatingElements3D />
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Analyze and Improve Your Research Papers with AI
              </h1>
              <p className="text-lg mb-8 text-slate-300 dark:text-slate-400 leading-relaxed">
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
              <div className="mt-8 p-4 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-lg border border-white/20 dark:border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Coins className="h-5 w-5 text-yellow-400" />
                  <span className="text-sm font-medium text-white">Credit-Based Pricing</span>
                </div>
                <p className="text-xs text-slate-300 dark:text-slate-400">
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
      <section className="py-20 px-4 md:px-8 bg-white dark:bg-slate-900 relative overflow-hidden">
        <FloatingElements3D />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">
              Comprehensive Analysis Tools
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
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
                className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <div
                  className={`bg-gradient-to-r ${feature.gradient} rounded-full w-14 h-14 flex items-center justify-center mb-6`}
                >
                  <feature.icon className="text-white w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview Section */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-br from-slate-100 to-blue-100 dark:from-slate-800 dark:to-blue-900 relative overflow-hidden">
        <FloatingElements3D />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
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
                className={`relative bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/20 p-8 transform hover:scale-105 transition-all duration-300 ${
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
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">{plan.name}</h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm mb-4">Ideal for {plan.ideal}</p>
                  <div className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-1">₹{plan.price}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400 mb-6">{plan.credits} credits</div>
                  <Link
                    href="/pricing"
                    className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 inline-block text-center ${
                      plan.popular
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg"
                        : "bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100"
                    }`}
                  >
                    Choose Plan
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
            >
              View all pricing options
              <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 md:px-8 bg-white dark:bg-slate-900 relative overflow-hidden">
        <FloatingElements3D />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">How RECHK Works</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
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
                className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/20 text-center transform hover:scale-105 transition-all duration-300"
              >
                <div
                  className={`bg-gradient-to-r ${step.gradient} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6`}
                >
                  <span className="text-white text-2xl font-bold">{step.step}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">{step.title}</h3>
                <p className="text-slate-600 dark:text-slate-300">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-br from-slate-100 to-blue-100 dark:from-slate-800 dark:to-blue-900 relative overflow-hidden">
        <FloatingElements3D />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">
              What Researchers Say
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Join thousands of researchers who have improved their papers with RECHK.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. HAREKESH SEHRAWAT",
                role: "Professor of Computer Science",
                initials: "HS",
                testimonial:
                  "RECHK's credit system is perfect for my research needs. I only pay for what I use, and the analysis quality is exceptional.",
                gradient: "from-blue-500 to-blue-600",
                starColor: "text-blue-500",
              },
              {
                name: "Dr. Jyotsana",
                role: "Research Scientist",
                initials: "DJ",
                testimonial:
                  "The AI content detection feature saved my career. The credit-based pricing makes it affordable for regular use.",
                gradient: "from-indigo-500 to-indigo-600",
                starColor: "text-indigo-500",
              },
              {
                name: "Dr. Reena",
                role: "PhD Candidate",
                initials: "DR",
                testimonial:
                  "As a student, the flexible pricing is amazing. I can buy credits when I need them without monthly commitments.",
                gradient: "from-cyan-500 to-cyan-600",
                starColor: "text-cyan-500",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/20 transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div
                    className={`bg-gradient-to-r ${testimonial.gradient} rounded-full w-12 h-12 flex items-center justify-center mr-4`}
                  >
                    <span className="text-white font-bold">{testimonial.initials}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">{testimonial.name}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-4">{testimonial.testimonial}</p>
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
      <section className="py-20 px-4 md:px-8 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950 text-white relative overflow-hidden">
        <FloatingElements3D />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Improve Your Research Papers?</h2>
          <p className="text-lg mb-8 text-slate-300 dark:text-slate-400 max-w-2xl mx-auto">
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
    </div>
  )
}
