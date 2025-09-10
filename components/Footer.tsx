import Link from "next/link";
import { MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Brand */}
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 bg-parklee-green/10 rounded-xl flex items-center justify-center">
              <MapPin className="w-5 h-5 text-parklee-green" />
            </div>
            <span className="text-xl font-semibold text-white">Parklee</span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
            <Link href="/#features" className="text-zinc-400 hover:text-white transition-colors">
              Features
            </Link>
            <Link href="/privacy" className="text-zinc-400 hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-zinc-400 hover:text-white transition-colors">
              Terms
            </Link>
            <a 
              href="https://github.com/Juan-Oclock/Parkee" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} Parklee
          </p>
        </div>
      </div>
    </footer>
  );
}
