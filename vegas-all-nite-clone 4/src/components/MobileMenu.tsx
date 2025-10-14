"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        className="md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-white md:hidden top-[72px]">
          <nav className="flex flex-col p-8 gap-6">
            <a
              href="#vip-packages"
              className="text-xl font-semibold hover:opacity-70 transition"
              onClick={() => setIsOpen(false)}
            >
              VIP PACKAGES
            </a>
            <a
              href="#about"
              className="text-xl font-semibold hover:opacity-70 transition"
              onClick={() => setIsOpen(false)}
            >
              ABOUT US
            </a>
            <a
              href="#book"
              className="text-xl font-semibold hover:opacity-70 transition"
              onClick={() => setIsOpen(false)}
            >
              BOOK NOW
            </a>
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-4">Follow Us</p>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/vegasallnite/" className="hover:opacity-70">
                  Instagram
                </a>
                <a href="https://www.facebook.com/vegasallnite/" className="hover:opacity-70">
                  Facebook
                </a>
                <a href="https://twitter.com/vegasallnite" className="hover:opacity-70">
                  Twitter
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
