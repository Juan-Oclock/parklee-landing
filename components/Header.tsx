"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, MapPin, Apple } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-zinc-800">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-9 h-9 bg-parklee-green/10 rounded-xl flex items-center justify-center">
              <MapPin className="w-5 h-5 text-parklee-green" />
            </div>
            <span className="text-xl font-semibold text-white">Parklee</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/#features" className="text-zinc-400 hover:text-white transition-colors text-sm">
              Features
            </Link>
            <Link href="/privacy" className="text-zinc-400 hover:text-white transition-colors text-sm">
              Privacy
            </Link>
            <Button className="bg-parklee-green hover:bg-parklee-green/90 text-black font-medium rounded-full px-6 py-2 text-sm">
              <Apple className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-zinc-800">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/#features" 
                className="text-zinc-400 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Features
              </Link>
              <Link 
                href="/privacy" 
                className="text-zinc-400 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Privacy
              </Link>
              <Button className="bg-parklee-green hover:bg-parklee-green/90 text-black font-medium rounded-full px-6 py-2 w-full">
                <Apple className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
