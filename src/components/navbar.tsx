"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Menu, X, ChevronDown } from "lucide-react"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)
  const [aboutOpen, setAboutOpen] = React.useState(false)
  const [servicesOpen, setServicesOpen] = React.useState(false)
  const [clientsOpen, setClientsOpen] = React.useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-700/50 bg-gradient-to-r from-gray-900 via-black to-gray-900 backdrop-blur-xl shadow-2xl">
      <div className="container flex h-32 items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center py-3 transition-transform hover:scale-105 duration-300">
          <div className="relative">
            <Image 
              src="/logo.png" 
              alt="Tierney and Ohlms" 
              width={250} 
              height={250} 
              className="object-contain filter drop-shadow-lg max-h-28"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-10">
          <Link href="/" className="relative group px-3 py-2 text-sm font-semibold text-gray-100 hover:text-white transition-all duration-300">
            <span className="relative z-10">Home</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Link>
          
          {/* Services with Dropdown */}
          <div 
            className="relative group"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <div 
              className="relative group px-3 py-2 text-sm font-semibold text-gray-100 hover:text-white transition-all duration-300 cursor-pointer"
            >
              <Link href="/services" className="flex items-center space-x-2">
                <span className="relative z-10">Services</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
              </Link>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            {servicesOpen && (
              <div 
                className="absolute top-full left-0 pt-2 z-50"
              >
                <div className="w-64 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border border-gray-600/50 rounded-xl shadow-2xl backdrop-blur-xl py-3">
                  <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-700/50 mb-2">Our Services</div>
                  <Link href="/services/financial-planning" className="block px-4 py-3 text-sm text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 rounded-lg mx-2">
                    <span className="flex items-center">
                      <span>Financial Planning & Analysis</span>
                    </span>
                  </Link>
                  <Link href="/services/accounting-bookkeeping" className="block px-4 py-3 text-sm text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 rounded-lg mx-2">
                    <span className="flex items-center">
                      <span>Accounting & Bookkeeping</span>
                    </span>
                  </Link>
                  <Link href="/services/business-consulting" className="block px-4 py-3 text-sm text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 rounded-lg mx-2">
                    <span className="flex items-center">
                      <span>Business Consulting</span>
                    </span>
                  </Link>
                  <Link href="/services/tax-services" className="block px-4 py-3 text-sm text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 rounded-lg mx-2">
                    <span className="flex items-center">
                      <span>Tax Services</span>
                    </span>
                  </Link>
                  <Link href="/services/nonprofit-services" className="block px-4 py-3 text-sm text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 rounded-lg mx-2">
                    <span className="flex items-center">
                      <span>Nonprofit Services</span>
                    </span>
                  </Link>
                  <Link href="/services/small-business-support" className="block px-4 py-3 text-sm text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 rounded-lg mx-2">
                    <span className="flex items-center">
                      <span>Small Business Support</span>
                    </span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Who We Serve with Dropdown */}
          <div 
            className="relative group"
            onMouseEnter={() => setClientsOpen(true)}
            onMouseLeave={() => setClientsOpen(false)}
          >
            <div 
              className="relative group px-3 py-2 text-sm font-semibold text-gray-100 hover:text-white transition-all duration-300 cursor-pointer"
            >
              <Link href="/clients" className="flex items-center space-x-2">
                <span className="relative z-10">Who We Serve</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
              </Link>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            {clientsOpen && (
              <div 
                className="absolute top-full left-0 pt-2 z-50"
              >
                <div className="w-64 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border border-gray-600/50 rounded-xl shadow-2xl backdrop-blur-xl py-3">
                  <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-700/50 mb-2">Client Types</div>
                  <Link href="/clients/small-businesses" className="block px-4 py-3 text-sm text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 rounded-lg mx-2">
                    <span className="flex items-center">
                      <span>Small Businesses</span>
                    </span>
                  </Link>
                  <Link href="/clients/corporations" className="block px-4 py-3 text-sm text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 rounded-lg mx-2">
                    <span className="flex items-center">
                      <span>Corporations</span>
                    </span>
                  </Link>
                  <Link href="/clients/nonprofit-organizations" className="block px-4 py-3 text-sm text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 rounded-lg mx-2">
                    <span className="flex items-center">
                      <span>Nonprofit Organizations</span>
                    </span>
                  </Link>
                  <Link href="/clients/educational-institutions" className="block px-4 py-3 text-sm text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 rounded-lg mx-2">
                    <span className="flex items-center">
                      <span>Educational Institutions</span>
                    </span>
                  </Link>
                  <Link href="/clients/real-estate" className="block px-4 py-3 text-sm text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 rounded-lg mx-2">
                    <span className="flex items-center">
                      <span>Real Estate</span>
                    </span>
                  </Link>
                  <Link href="/clients/individuals-families" className="block px-4 py-3 text-sm text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 rounded-lg mx-2">
                    <span className="flex items-center">
                      <span>Individuals & Families</span>
                    </span>
                  </Link>
                </div>
              </div>
            )}
          </div>
          
          {/* About with Dropdown */}
          <div 
            className="relative group"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <div 
              className="relative group px-3 py-2 text-sm font-semibold text-gray-100 hover:text-white transition-all duration-300 cursor-pointer"
            >
              <Link href="/about" className="flex items-center space-x-2">
                <span className="relative z-10">About</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
              </Link>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            {aboutOpen && (
              <div 
                className="absolute top-full left-0 pt-2 z-50"
              >
                <div className="w-56 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border border-gray-600/50 rounded-xl shadow-2xl backdrop-blur-xl py-3">
                  <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-700/50 mb-2">About Us</div>
                  <Link href="/team" className="block px-4 py-3 text-sm text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 rounded-lg mx-2">
                    <span className="flex items-center">
                      <span>Our Team</span>
                    </span>
                  </Link>
                  <Link href="/process" className="block px-4 py-3 text-sm text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 rounded-lg mx-2">
                    <span className="flex items-center">
                      <span>Our Process</span>
                    </span>
                  </Link>
                </div>
              </div>
            )}
          </div>


        </div>

        {/* Contact Us Button */}
        <div className="hidden lg:flex">
          <Button asChild className="bg-white hover:bg-gray-100 text-black border-0 px-6 py-2.5 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <Link href="/contact" className="flex items-center space-x-2">
              <span>Contact Us</span>
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 rounded-lg text-gray-100 hover:text-white hover:bg-gray-800/50 transition-all duration-300"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-600/50 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 backdrop-blur-xl">
          <div className="container py-6 px-6 space-y-3">
            <Link href="/" className="block px-4 py-3 text-sm font-semibold text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
              Home
            </Link>
            
            {/* Services Section */}
            <div className="space-y-2 border-t border-gray-700/50 pt-3">
              <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Services</div>
              <div className="space-y-1">
                <Link href="/services" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  All Services
                </Link>
                <Link href="/services/financial-planning" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  Financial Planning & Analysis
                </Link>
                <Link href="/services/accounting-bookkeeping" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  Accounting & Bookkeeping
                </Link>
                <Link href="/services/business-consulting" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  Business Consulting
                </Link>
                <Link href="/services/tax-services" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  Tax Services
                </Link>
                <Link href="/services/nonprofit-services" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  Nonprofit Services
                </Link>
                <Link href="/services/small-business-support" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  Small Business Support
                </Link>
              </div>
            </div>

            {/* Who We Serve Section */}
            <div className="space-y-2 border-t border-gray-700/50 pt-3">
              <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Who We Serve</div>
              <div className="space-y-1">
                <Link href="/clients" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  All Clients
                </Link>
                <Link href="/clients/small-businesses" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  Small Businesses
                </Link>
                <Link href="/clients/corporations" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  Corporations
                </Link>
                <Link href="/clients/nonprofit-organizations" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  Nonprofit Organizations
                </Link>
                <Link href="/clients/educational-institutions" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  Educational Institutions
                </Link>
                <Link href="/clients/real-estate" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  Real Estate
                </Link>
                <Link href="/clients/individuals-families" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  Individuals & Families
                </Link>
              </div>
            </div>
            
            {/* About Section */}
            <div className="space-y-2 border-t border-gray-700/50 pt-3">
              <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">About</div>
              <div className="space-y-1">
                <Link href="/about" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  About Us
                </Link>
                <Link href="/team" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  Our Team
                </Link>
                <Link href="/process" className="block px-6 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 rounded-lg transition-all duration-200">
                  Our Process
                </Link>
              </div>
            </div>



            <div className="pt-4 border-t border-gray-700/50">
              <Button asChild className="w-full bg-white hover:bg-gray-100 text-black border-0 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}