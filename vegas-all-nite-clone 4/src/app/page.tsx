import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Instagram, Facebook, Twitter } from "lucide-react"
import Image from "next/image"
import { MobileMenu } from "@/components/MobileMenu"
import { BookingForm } from "@/components/BookingForm"

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white text-black">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight">
            VEGAS ALL NITE
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#vip-packages" className="hover:opacity-70 transition">VIP PACKAGES</a>
            <a href="#about" className="hover:opacity-70 transition">ABOUT US</a>
            <a href="#book" className="hover:opacity-70 transition">BOOK NOW</a>
          </nav>

          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/vegasallnite/" className="hover:opacity-70 transition">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://www.facebook.com/vegasallnite/" className="hover:opacity-70 transition">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://twitter.com/vegasallnite" className="hover:opacity-70 transition">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://www.tripadvisor.com" className="hover:opacity-70 transition">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z"/>
              </svg>
            </a>
            <a href="https://www.yelp.com" className="hover:opacity-70 transition">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"/>
              </svg>
            </a>
            <MobileMenu />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://ext.same-assets.com/3492607784/2463244705.png"
            alt="Vegas party"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center px-4">
          <div className="mb-8 flex justify-center">
            <Image
              src="https://ext.same-assets.com/3492607784/2567694685.jpeg"
              alt="Vegas All Nite Logo"
              width={300}
              height={200}
              className="object-contain"
            />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 tracking-tight">
            EXPERIENCE LAS VEGAS LIKE A<br />TRUE INSIDER
          </h1>
          <BookingForm
            buttonClassName="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-all text-lg px-8 py-6"
          />
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-[#dbcbc4]">
              VEGAS ALL NITE
            </h2>
            <p className="text-xl md:text-2xl text-[#dbcbc4] tracking-wider">
              PREMIER CONCIERGE AND VIP SERVICE PROVIDER
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="bg-black border-white overflow-hidden group cursor-pointer hover:scale-105 transition-transform">
              <div className="relative h-64">
                <Image
                  src="https://ext.same-assets.com/3492607784/2463181588.jpeg"
                  alt="Dayclubs & Nightclubs"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 text-center border-t border-white bg-black">
                <h3 className="text-xl font-bold tracking-wide text-white">DAYCLUBS & NIGHTCLUBS</h3>
              </div>
            </Card>

            <Card className="bg-black border-white overflow-hidden group cursor-pointer hover:scale-105 transition-transform">
              <div className="relative h-64">
                <Image
                  src="https://ext.same-assets.com/3492607784/2369742083.png"
                  alt="Club Hopper"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 text-center border-t border-white bg-black">
                <h3 className="text-xl font-bold tracking-wide text-white">CLUB HOPPER</h3>
              </div>
            </Card>

            <Card className="bg-black border-white overflow-hidden group cursor-pointer hover:scale-105 transition-transform">
              <div className="relative h-64">
                <Image
                  src="https://ext.same-assets.com/3492607784/2523129459.png"
                  alt="Bachelor & Bachelorette"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 text-center border-t border-white bg-black">
                <h3 className="text-xl font-bold tracking-wide text-white">BACHELOR &<br/>BACHELORETTE</h3>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Luxury Services Section */}
      <section className="py-20 px-4 bg-black">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="relative h-[400px] lg:h-[600px]">
              <Image
                src="https://ext.same-assets.com/3492607784/1137366064.jpeg"
                alt="Welcome to Las Vegas Sign"
                fill
                className="object-cover rounded-lg"
              />
            </div>

            <div className="text-center lg:text-left">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#dbcbc4] tracking-tight">
                LUXURY TAILORED SERVICES
              </h2>
              <p className="text-lg mb-8 leading-relaxed text-gray-300">
                Whether you're an everyday visitor or a discerning client seeking luxury experiences,
                we specialize in curating personalized services for individuals and their guests.
                From customized itineraries to tailored experiences, we ensure your Las Vegas visit
                is nothing short of exceptional.
              </p>
              <Button
                size="lg"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-all px-8"
              >
                LEARN MORE ABOUT US
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-20 px-4 bg-black">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="relative h-48 overflow-hidden">
              <Image
                src="https://ext.same-assets.com/3492607784/1123234858.jpeg"
                alt="Gallery 1"
                fill
                className="object-cover hover:scale-110 transition-transform"
              />
            </div>
            <div className="relative h-48 overflow-hidden">
              <Image
                src="https://ext.same-assets.com/3492607784/3653113166.jpeg"
                alt="Gallery 2"
                fill
                className="object-cover hover:scale-110 transition-transform"
              />
            </div>
            <div className="relative h-48 overflow-hidden">
              <Image
                src="https://ext.same-assets.com/3492607784/2841959276.jpeg"
                alt="Gallery 3"
                fill
                className="object-cover hover:scale-110 transition-transform"
              />
            </div>
            <div className="relative h-48 overflow-hidden">
              <Image
                src="https://ext.same-assets.com/3492607784/2037541956.webp"
                alt="Gallery 4"
                fill
                className="object-cover hover:scale-110 transition-transform"
              />
            </div>
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-all px-8"
            >
              FULL GALLERY
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-black">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-[#dbcbc4] tracking-tight">
            UNPARALLELED SERVICE AND EXPERTISE
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
            <div className="relative h-96">
              <Image
                src="https://ext.same-assets.com/3492607784/2567694685.jpeg"
                alt="Vegas All Nite Logo"
                fill
                className="object-contain"
              />
            </div>

            <div className="text-center flex flex-col justify-center px-4">
              <p className="text-lg italic mb-6 leading-relaxed">
                "Just the best! Quality and quantity, the greatest way to see, experience,
                and enjoy Vegas! Thank you for such extraordinary service and exemplary care!"
              </p>
              <p className="font-bold text-xl mb-4">SHAYNA E.</p>
              <div className="flex justify-center gap-4">
                <a href="https://www.tripadvisor.com" className="hover:opacity-70">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z"/>
                  </svg>
                </a>
                <a href="https://www.yelp.com" className="hover:opacity-70">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-32 px-4">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://ext.same-assets.com/3492607784/2906229465.jpeg"
            alt="Vegas Skyline"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
            GET THE VIP EXPERIENCE WITH VEGAS ALL NITE
          </h2>
          <BookingForm
            buttonClassName="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-all text-lg px-8 py-6"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-xl font-bold tracking-tight">
              VEGAS ALL NITE
            </div>

            <div className="text-sm text-gray-400">
              © 2025 VEGAS ALL NITE - ALL RIGHTS RESERVED. SITE BY WWW.SKC.AGENCY
            </div>

            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/vegasallnite/" className="hover:opacity-70 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/vegasallnite/" className="hover:opacity-70 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://twitter.com/vegasallnite" className="hover:opacity-70 transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.tripadvisor.com" className="hover:opacity-70 transition">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z"/>
                </svg>
              </a>
              <a href="https://www.yelp.com" className="hover:opacity-70 transition">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
