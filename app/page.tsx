import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Clock,
  Camera,
  Navigation,
  Shield,
  Star,
  ArrowRight,
  CheckCircle,
  StickyNote,
  Apple,
  Sparkles,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Gradient orb background effect */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-parklee-green/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-parklee-green/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-parklee-green/10 border border-parklee-green/20">
                <Sparkles className="w-4 h-4 text-parklee-green" />
                <span className="text-sm text-parklee-green font-medium">Now on iOS 17+</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
                Never lose your
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-parklee-green to-lime-400"> car</span> again
              </h1>
              
              <p className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-lg">
                One tap to save. One tap to find. The simplest parking app ever made.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button className="bg-parklee-green hover:bg-parklee-green/90 text-black font-semibold rounded-full px-8 py-6 text-base shadow-lg shadow-parklee-green/25 hover:shadow-xl hover:shadow-parklee-green/30 transition-all">
                  <Apple className="w-5 h-5 mr-2" />
                  Download for iOS
                </Button>
                <Button variant="ghost" className="text-zinc-400 hover:text-white rounded-full px-8 py-6 text-base border border-zinc-800 hover:border-zinc-700 transition-all">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
              
              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-parklee-green text-parklee-green" />
                    ))}
                  </div>
                  <span className="text-sm text-zinc-500">4.9 rating</span>
                </div>
                <span className="text-sm text-zinc-500">1000+ drivers</span>
                <span className="text-sm text-zinc-500">100% private</span>
              </div>
            </div>
            
            <div className="relative flex items-center justify-center">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 bg-gradient-to-b from-parklee-green/20 to-transparent blur-3xl" />
              
              {/* App screenshot without frame */}
              <div className="relative w-[280px] sm:w-[320px] lg:w-[380px] aspect-[9/19.5]">
                <Image
                  src="/parklee-home2.png"
                  alt="Parklee App Screenshot"
                  fill
                  className="object-contain rounded-[2.5rem] shadow-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Simple by design
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Every feature carefully crafted for one purpose: helping you find your car.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="group relative bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all duration-300">
              <div className="w-12 h-12 bg-parklee-green/10 rounded-xl flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 text-parklee-green" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                One-Tap Save
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                Save your location instantly. No forms, no friction.
              </p>
            </div>

            <div className="group relative bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all duration-300">
              <div className="w-12 h-12 bg-parklee-green/10 rounded-xl flex items-center justify-center mb-6">
                <Navigation className="w-6 h-6 text-parklee-green" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Turn-by-Turn Navigation
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                Real-time location updates guide you back to your parked car.
              </p>
            </div>

            <div className="group relative bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all duration-300">
              <div className="w-12 h-12 bg-parklee-green/10 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-parklee-green" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                100% Private
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                No accounts. No tracking. Your data stays on your device.
              </p>
            </div>

            <div className="group relative bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all duration-300">
              <div className="w-12 h-12 bg-parklee-green/10 rounded-xl flex items-center justify-center mb-6">
                <Clock className="w-6 h-6 text-parklee-green" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Parking Timer
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                Automatic time tracking from the moment you park.
              </p>
            </div>

            <div className="group relative bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all duration-300">
              <div className="w-12 h-12 bg-parklee-green/10 rounded-xl flex items-center justify-center mb-6">
                <Camera className="w-6 h-6 text-parklee-green" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Photo Memory
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                Snap a photo to visually remember your spot.
              </p>
            </div>

            <div className="group relative bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-all duration-300">
              <div className="w-12 h-12 bg-parklee-green/10 rounded-xl flex items-center justify-center mb-6">
                <StickyNote className="w-6 h-6 text-parklee-green" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Quick Notes
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                Add context like floor level or parking zone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-parklee-green/10 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-parklee-green/10 rounded-2xl mb-8">
              <Shield className="w-8 h-8 text-parklee-green" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Your privacy matters
            </h2>
            <p className="text-lg text-zinc-400 mb-12 leading-relaxed">
              No accounts. No cloud. No tracking. Everything stays on your device, always.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <CheckCircle className="w-6 h-6 text-parklee-green mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-2">Zero data collection</h3>
                <p className="text-sm text-zinc-400">
                  We never see your location or usage
                </p>
              </div>
              <div className="text-center">
                <CheckCircle className="w-6 h-6 text-parklee-green mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-2">100% local storage</h3>
                <p className="text-sm text-zinc-400">
                  Everything saved on your iPhone only
                </p>
              </div>
              <div className="text-center">
                <CheckCircle className="w-6 h-6 text-parklee-green mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-2">Works offline</h3>
                <p className="text-sm text-zinc-400">
                  No internet connection needed
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-r from-parklee-green to-lime-400 rounded-3xl p-16 text-center overflow-hidden">
            {/* Pattern overlay */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, black 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
              }} />
            </div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
                Start parking smarter
              </h2>
              <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
                Join thousands who never lose their car anymore
              </p>
              <Button className="bg-black text-white hover:bg-black/90 rounded-full px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
                <Apple className="w-5 h-5 mr-2" />
                Download Free
              </Button>
              <p className="text-sm text-black/60 mt-4">
                iOS 17+ • iPhone compatible
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
