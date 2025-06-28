"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { useCredits } from "@/context/credit-context"
import { Check, Star, Zap, Crown, Building, ArrowRight, CreditCard, ChevronDown, ChevronUp } from "lucide-react"

interface PricingPlan {
  id: string
  name: string
  credits: number
  price: number
  pricePerCredit: number
  estimatedAnalyses: number
  icon: React.ReactNode
  color: string
  popular?: boolean
  features: string[]
}

/**
 * Razorpay Checkout script loader
 */
function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (document.getElementById('razorpay-sdk')) return resolve(true);
    const script = document.createElement('script');
    script.id = 'razorpay-sdk';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

declare global {
  interface Window {
    Razorpay?: any;
  }
}

export default function PricingPage() {
  const router = useRouter()
  const { isAuthenticated, user } = useAuth()
  const { addCredits, refreshData } = useCredits()
  const [loading, setLoading] = useState<string | null>(null)
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null)

  const toggleFaq = (id: string) => {
    if (expandedFaq === id) {
      setExpandedFaq(null)
    } else {
      setExpandedFaq(id)
    }
  }

  const plans: PricingPlan[] = [
    {
      id: "starter",
      name: "Starter",
      credits: 10,
      price: 99,
      pricePerCredit: 9.9,
      estimatedAnalyses: 10,
      icon: <Star className="h-6 w-6" />,
      color: "green",
      features: [
        "10 research paper analyses",
        "DPI support (1.5x credits)",
        "Basic plagiarism detection",
        "AI content identification",
        "PDF reports",
        "Email support",
      ],
    },
    {
      id: "standard",
      name: "Standard",
      credits: 50,
      price: 399,
      pricePerCredit: 7.98,
      estimatedAnalyses: 50,
      icon: <Zap className="h-6 w-6" />,
      color: "blue",
      popular: true,
      features: [
        "50 research paper analyses",
        "DPI support (1.5x credits)",
        "Advanced plagiarism detection",
        "AI content identification",
        "Detailed PDF reports",
        "Priority email support",
        "Analysis history",
        "Export capabilities",
      ],
    },
    {
      id: "pro",
      name: "Pro",
      credits: 150,
      price: 999,
      pricePerCredit: 6.66,
      estimatedAnalyses: 150,
      icon: <Crown className="h-6 w-6" />,
      color: "purple",
      features: [
        "150 research paper analyses",
        "DPI support (1.5x credits)",
        "Premium plagiarism detection",
        "Advanced AI content analysis",
        "Comprehensive PDF reports",
        "Priority support",
        "Advanced analytics",
        "API access",
        "Bulk upload",
        "Custom templates",
      ],
    },
    {
      id: "institutional",
      name: "Institutional",
      credits: 0,
      price: 0,
      pricePerCredit: 5,
      estimatedAnalyses: 0,
      icon: <Building className="h-6 w-6" />,
      color: "yellow",
      features: [
        "Custom credit allocation",
        "Bulk analysis capabilities",
        "Dedicated account manager",
        "Custom integrations",
        "Advanced reporting",
        "SSO integration",
        "Training sessions",
        "24/7 support",
        "Custom branding",
        "Volume discounts",
      ],
    },
  ]

  const faqs = [
    {
      id: "credits",
      question: "How do credits work?",
      answer:
        "Each research paper analysis costs 1 credit. If you include supplementary materials (ZIP files), it costs 1.5 credits total. Credits never expire and can be used anytime.",
    },
    {
      id: "dpi-support",
      question: "What's included in DPI support?",
      answer:
        "DPI support analyzes images, figures, and supplementary materials in your ZIP files, providing detailed insights about image quality and formatting.",
    },
    {
      id: "upgrade",
      question: "Can I upgrade my plan?",
      answer:
        "Yes! You can purchase additional credits anytime. All credits are added to your account and can be used together regardless of which plan you purchased.",
    },
    {
      id: "refund",
      question: "Is there a refund policy?",
      answer:
        "We offer a 7-day money-back guarantee for unused credits. If our analysis fails due to technical issues, credits are automatically refunded.",
    },
  ]

  const handlePurchase = async (plan: PricingPlan) => {
    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    if (plan.id === "institutional") {
      window.open("mailto:sales@rechk.com?subject=Institutional Plan Inquiry", "_blank")
      return
    }

    setLoading(plan.id)

    try {
      await loadRazorpayScript();
      const res = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: plan.price, currency: 'INR', receipt: `plan_${plan.id}_${Date.now()}` }),
      });
      const data = await res.json();
      if (!res.ok || !data.order) {
        window.alert("Failed to create payment order. Please try again.");
        setLoading(null);
        return;
      }
      const order = data.order;
      const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
      if (!razorpayKey) {
        window.alert("Razorpay key is not set in environment variables.");
        setLoading(null);
        return;
      }
      const options = {
        key: razorpayKey,
        amount: order.amount,
        currency: order.currency,
        name: 'Rechk',
        description: `${plan.name} Plan Purchase`,
        order_id: order.id,
        handler: async function (response: any) {
          try {
            // Payment success - add credits immediately for better UX
            await addCredits(plan.price, plan.credits, "razorpay", response.razorpay_payment_id);

            // Show success message
            window.alert(`Payment successful! ${plan.credits} credits have been added to your account.`);

            // Refresh data to ensure UI is updated
            await refreshData();

            // Redirect to dashboard
            router.push("/dashboard?purchase=success");
          } catch (error) {
            console.error("Error adding credits:", error);
            window.alert("Payment successful! Credits will be added shortly.");
            router.push("/dashboard?purchase=success");
          }
        },
        prefill: {
          name: user?.displayName || '',
          email: user?.email || '',
        },
        notes: {
          planId: plan.id,
          credits: plan.credits,
          userId: user?.id || '',
        },
        theme: { color: "#2563eb" },
      };
      if (window.Razorpay) {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        window.alert("Razorpay SDK failed to load. Please try again later.");
      }
      setLoading(null);
    } catch (error) {
      console.error("Payment error:", error);
      setLoading(null);
    }
  }

  const getColorClasses = (color: string, variant: "bg" | "text" | "border" | "hover") => {
    const colorMap = {
      green: {
        bg: "bg-green-500",
        text: "text-green-600 dark:text-green-400",
        border: "border-green-500",
        hover: "hover:bg-green-600",
      },
      blue: {
        bg: "bg-blue-500",
        text: "text-blue-600 dark:text-blue-400",
        border: "border-blue-500",
        hover: "hover:bg-blue-600",
      },
      purple: {
        bg: "bg-purple-500",
        text: "text-purple-600 dark:text-purple-400",
        border: "border-purple-500",
        hover: "hover:bg-purple-600",
      },
      yellow: {
        bg: "bg-yellow-500",
        text: "text-yellow-600 dark:text-yellow-400",
        border: "border-yellow-500",
        hover: "hover:bg-yellow-600",
      },
    }
    return colorMap[color as keyof typeof colorMap][variant]
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">
            Choose Your Research Analysis Plan
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Professional AI-powered research paper analysis with flexible credit-based pricing. Perfect for students,
            researchers, and institutions.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white dark:bg-slate-800 rounded-2xl shadow-xl border-2 transition-all duration-300 hover:shadow-2xl hover:scale-105 ${
                plan.popular ? "border-blue-500" : "border-slate-200 dark:border-slate-700"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg whitespace-nowrap">
                    ⭐ Most Popular
                  </span>
                </div>
              )}

              <div className="p-8">
                {/* Plan Header */}
                <div className="text-center mb-6">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${getColorClasses(plan.color, "bg")} text-white mb-4`}
                  >
                    {plan.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">{plan.name}</h3>
                  {plan.id !== "institutional" ? (
                    <div className="mb-4">
                      <div className="text-4xl font-bold text-slate-800 dark:text-slate-100">₹{plan.price}</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        ₹{plan.pricePerCredit.toFixed(2)} per credit
                      </div>
                    </div>
                  ) : (
                    <div className="mb-4">
                      <div className="text-4xl font-bold text-slate-800 dark:text-slate-100">Custom</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">Contact for quote</div>
                    </div>
                  )}
                </div>

                {/* Plan Details */}
                <div className="mb-6">
                  {plan.id !== "institutional" && (
                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                      <div className="text-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                        <div className="font-semibold text-slate-800 dark:text-slate-100">{plan.credits}</div>
                        <div className="text-slate-600 dark:text-slate-400">Credits</div>
                      </div>
                      <div className="text-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                        <div className="font-semibold text-slate-800 dark:text-slate-100">
                          ~{plan.estimatedAnalyses}
                        </div>
                        <div className="text-slate-600 dark:text-slate-400">Analyses</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="mb-8">
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-slate-600 dark:text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handlePurchase(plan)}
                  disabled={loading === plan.id}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                    plan.popular
                      ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700"
                      : `${getColorClasses(plan.color, "bg")} ${getColorClasses(plan.color, "hover")} text-white`
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {loading === plan.id ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                      Processing...
                    </>
                  ) : plan.id === "institutional" ? (
                    <>
                      Contact Sales
                      <ArrowRight className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      <CreditCard className="h-4 w-4" />
                      Buy Now
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-8">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="border-b border-slate-100 dark:border-slate-700 last:border-b-0 pb-4 last:pb-0"
              >
                <button
                  className="w-full flex items-center justify-between py-2 text-left"
                  onClick={() => toggleFaq(faq.id)}
                >
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{faq.question}</h3>
                  {expandedFaq === faq.id ? (
                    <ChevronUp className="h-5 w-5 text-slate-600 dark:text-slate-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-600 dark:text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {expandedFaq === faq.id && <p className="text-slate-600 dark:text-slate-300 pt-2 pb-1">{faq.answer}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="flex items-center justify-center gap-8 text-slate-500 dark:text-slate-400 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span>Instant Credit Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
