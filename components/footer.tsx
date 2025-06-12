"use client"

import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative h-10 w-32">
                <Image
                  src="/images/rechk-logo.png"
                  alt="RECHK Logo"
                  width={120}
                  height={40}
                  className="object-contain brightness-150 contrast-125"
                />
              </div>
            </Link>
            <p className="text-slate-300 text-sm">
              RECHK helps researchers analyze and improve their academic papers with advanced AI tools.
            </p>
            <div className="flex space-x-4">
              <Link
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-colors"
              >
                <Facebook size={20} />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-colors"
              >
                <Twitter size={20} />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link
                href="https://www.instagram.com/rechk_in/?utm_source=ig_web_button_share_sheet"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-colors"
              >
                <Instagram size={20} />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-colors"
              >
                <Linkedin size={20} />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-slate-300 hover:text-blue-400 transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/upload" className="text-slate-300 hover:text-blue-400 transition-colors text-sm">
                  Upload Paper
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-slate-300 hover:text-blue-400 transition-colors text-sm">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/history" className="text-slate-300 hover:text-blue-400 transition-colors text-sm">
                  Analysis History
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-slate-300 hover:text-blue-400 transition-colors text-sm">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-slate-300 hover:text-blue-400 transition-colors text-sm">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/resources#journals"
                  className="text-slate-300 hover:text-blue-400 transition-colors text-sm"
                >
                  Academic Journals
                </Link>
              </li>
              <li>
                <Link
                  href="/resources#preprints"
                  className="text-slate-300 hover:text-blue-400 transition-colors text-sm"
                >
                  Preprint Servers
                </Link>
              </li>
              <li>
                <Link
                  href="/resources#metrics"
                  className="text-slate-300 hover:text-blue-400 transition-colors text-sm"
                >
                  Understanding Metrics
                </Link>
              </li>
              <li>
                <Link href="/resources#faq" className="text-slate-300 hover:text-blue-400 transition-colors text-sm">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-slate-300 hover:text-blue-400 transition-colors text-sm">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/tutorials" className="text-slate-300 hover:text-blue-400 transition-colors text-sm">
                  Tutorials
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="mr-2 h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <Link
                  href="https://maps.google.com/?q=123+Research+Avenue,+Academic+City,+CA+94105"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-blue-400 transition-colors text-sm"
                >
                  123 Research Avenue,
                  <br />
                  Academic City, CA 94105
                </Link>
              </li>
              <li className="flex items-center">
                <Phone className="mr-2 h-5 w-5 text-blue-400 flex-shrink-0" />
                <Link href="tel:+14155552671" className="text-slate-300 hover:text-blue-400 transition-colors text-sm">
                  +1 (415) 555-2671
                </Link>
              </li>
              <li className="flex items-center">
                <Mail className="mr-2 h-5 w-5 text-blue-400 flex-shrink-0" />
                <Link
                  href="mailto:support@rechk.com"
                  className="text-slate-300 hover:text-blue-400 transition-colors text-sm"
                >
                  support@rechk.com
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm mb-4 md:mb-0">© {currentYear} RECHK. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link href="/terms" className="text-slate-400 hover:text-blue-400 transition-colors">
              Terms of Service
            </Link>
            <Link href="/privacy" className="text-slate-400 hover:text-blue-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/cookies" className="text-slate-400 hover:text-blue-400 transition-colors">
              Cookie Policy
            </Link>
            <Link href="/accessibility" className="text-slate-400 hover:text-blue-400 transition-colors">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
