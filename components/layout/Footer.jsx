"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#141416] border-t border-white/10 py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6" aria-label="Pathly Home">
              <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 2C8.268 2 2 8.268 2 16C2 23.732 8.268 30 16 30C23.732 30 30 23.732 30 16C30 8.268 23.732 2 16 2Z" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M10 16C10 12.686 12.686 10 16 10C19.314 10 22 12.686 22 16" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M22 16C22 19.314 19.314 22 16 22C12.686 22 10 19.314 10 16" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 10V16" stroke="#F5B83D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="16" cy="16" r="2" fill="#6366F1"/>
              </svg>
              <span className="font-heading font-bold text-xl text-white">Pathly</span>
            </Link>
            <p className="text-[#71717A] text-sm leading-relaxed max-w-xs mb-6">
              The AI-native career platform. Built for people who take their work seriously.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-[#71717A] hover:text-[#6366F1] transition-colors" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
              </a>
              <a href="#" className="text-[#71717A] hover:text-[#6366F1] transition-colors" aria-label="Dribbble">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 2a10 10 0 0 0 0 20 10 10 0 0 0 0-20zm0 2a8 8 0 0 1 7.8 5.6 8 8 0 0 1-7.8 5.6 8 8 0 0 1-7.8-5.6A8 8 0 0 1 12 4" /></svg>
              </a>
              <a href="#" className="text-[#71717A] hover:text-[#6366F1] transition-colors" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </a>
            </div>
          </div>

          {/* Product Column */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-3">
              {["Job discovery", "Worker AI", "Companies", "Salary data"].map(item => (
                <li key={item}><Link href="#" className="text-[#A1A1AA] hover:text-[#6366F1] transition-colors text-sm">{item}</Link></li>
              ))}
            </ul>
          </div>

          {/* Navigations Column */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Navigations</h4>
            <ul className="space-y-3">
              {["Help center", "Career library", "Contact"].map(item => (
                <li key={item}><Link href="#" className="text-[#A1A1AA] hover:text-[#6366F1] transition-colors text-sm">{item}</Link></li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-3">
              {["Brand Guideline", "Newsroom"].map(item => (
                <li key={item}><Link href="#" className="text-[#A1A1AA] hover:text-[#6366F1] transition-colors text-sm">{item}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span className="text-[#71717A] text-sm">&copy; {new Date().getFullYear()} Pathly. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-[#71717A] hover:text-[#6366F1] transition-colors text-sm">Terms & Policy</Link>
            <Link href="#" className="text-[#71717A] hover:text-[#6366F1] transition-colors text-sm">Privacy Guideline</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}