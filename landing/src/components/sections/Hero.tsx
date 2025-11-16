import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Modern Background with Multiple Layers - Fixed to cover entire viewport */}
      <div className="fixed inset-0 z-0">
        {/* Primary Background */}
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"
          }}
        />
        
        {/* Modern Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        {/* Subtle Primary Accent */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-transparent"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-5">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/30 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white/40 rounded-full animate-ping"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-primary/20 rounded-full animate-pulse"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 w-full pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl mx-auto text-center">
            
            {/* Modern Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 text-sm font-medium text-white/90 mb-8">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              Premium Swimming & Fitness Center
            </div>

            {/* Main Headlines - Ultra Modern */}
            <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-[0.9] tracking-tight">
                <span className="block">
                  <span className="inline">SWIM</span>
                  <span className="inline bg-gradient-to-r from-white via-white to-primary/30 bg-clip-text text-transparent ml-4">TRAIN</span>
                </span>
                <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light text-white/80">
                  with Keft Fitness
                </span>
              </h1>
            </div>

            {/* Modern Subtext */}
            <p className="text-lg sm:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed font-light mb-8 sm:mb-12 px-4">
              Your complete fitness destination featuring professional swimming lessons, 
              personal training, group fitness classes, and premium gym equipment sales. 
              Transform your body and mind with our comprehensive approach to wellness.
            </p>

            {/* Modern CTA Section with Glass Effects */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-12 sm:mb-16 px-4">
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 hover:border-white/30 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-2xl shadow-2xl hover:shadow-white/10 transition-all duration-300 group transform hover:scale-[1.02]"
              >
                Start Your Journey
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto bg-white/5 backdrop-blur-xl border border-white/30 text-white hover:bg-white/15 hover:border-white/50 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-2xl shadow-xl hover:shadow-white/5 transition-all duration-300"
              >
                Book Consultation
              </Button>
            </div>

            {/* Modern Trust Indicators with Glass Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 max-w-4xl mx-auto px-4">
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-3 sm:p-4 shadow-lg hover:shadow-white/10 transition-all duration-300 transform hover:scale-105">
                <div className="text-center">
                  <div className="text-lg sm:text-xl font-bold text-white mb-1">500+</div>
                  <div className="text-xs text-white/70 font-medium">Active Members</div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-3 sm:p-4 shadow-lg hover:shadow-white/10 transition-all duration-300 transform hover:scale-105">
                <div className="text-center">
                  <div className="text-lg sm:text-xl font-bold text-white mb-1">4.9★</div>
                  <div className="text-xs text-white/70 font-medium">Average Rating</div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-3 sm:p-4 shadow-lg hover:shadow-white/10 transition-all duration-300 transform hover:scale-105 col-span-2 lg:col-span-1">
                <div className="text-center">
                  <div className="text-lg sm:text-xl font-bold text-white mb-1">5+</div>
                  <div className="text-xs text-white/70 font-medium">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
