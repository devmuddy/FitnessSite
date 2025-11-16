import { Button } from "@/components/ui/button";
import { Waves, Dumbbell, Target, Users, CheckCircle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function About() {
  return (
    <section id="about" className="relative py-16 sm:py-20 lg:py-24 bg-white">
      {/* Modern Grid Background */}
      <div className="absolute inset-0 bg-white">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(10, 46, 93, 0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(10, 46, 93, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: '24px 24px'
          }}
        />
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5"></div>
        {/* Additional pattern overlay */}
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `
              radial-gradient(circle at 1px 1px, rgba(10, 46, 93, 0.15) 1px, transparent 0)
            `,
            backgroundSize: '20px 20px'
          }}
        />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 backdrop-blur-md border border-primary/20 rounded-full px-4 py-2 text-sm font-medium text-primary mb-6 relative overflow-hidden">
            {/* Pattern overlay */}
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `
                  radial-gradient(circle at 25% 25%, rgba(10, 46, 93, 0.1) 0%, transparent 50%),
                  radial-gradient(circle at 75% 75%, rgba(10, 46, 93, 0.1) 0%, transparent 50%)
                `,
                backgroundSize: '20px 20px'
              }}
            />
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse relative z-10"></div>
            <span className="relative z-10">About Keft Fitness</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-6 leading-tight">
            <span className="block">COMPLETE</span>
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              FITNESS DESTINATION
            </span>
          </h2>
          
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
            We're your complete fitness destination – offering professional swimming lessons, 
            personal training, group fitness classes, and premium gym equipment sales. 
            Everything you need to achieve your wellness goals in one place.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                Why Choose Keft Fitness?
              </h3>
              <p className="text-base text-gray-600 leading-relaxed">
                Our comprehensive facility combines professional swimming instruction, 
                cutting-edge fitness training, and premium equipment sales. From Olympic-sized 
                pools to state-of-the-art gym equipment, we provide everything you need for 
                your complete wellness journey.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1 text-sm">Professional Swimming</h4>
                  <p className="text-gray-600 text-xs">Certified swimming instructors for all levels</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1 text-sm">Premium Equipment Sales</h4>
                  <p className="text-gray-600 text-xs">Top-quality gym equipment for home and commercial use</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1 text-sm">Complete Fitness Programs</h4>
                  <p className="text-gray-600 text-xs">Personal training, group classes, and swimming lessons</p>
                </div>
              </div>
            </div>

            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white px-6 py-3 text-base font-semibold rounded-xl shadow-lg hover:shadow-primary/25 transition-all duration-300 group"
            >
              Learn More About Us
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>

          {/* Right Content - Modern Service Cards */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              {/* Service Cards */}
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl p-4 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:bg-white/90">
                <div className="bg-primary/10 p-2 rounded-lg w-fit mb-3">
                  <Waves className="h-5 w-5 text-primary" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1 text-sm">Swimming</h4>
                <p className="text-xs text-gray-600">Professional lessons for all levels</p>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl p-4 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:bg-white/90">
                <div className="bg-primary/10 p-2 rounded-lg w-fit mb-3">
                  <Dumbbell className="h-5 w-5 text-primary" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1 text-sm">Strength Training</h4>
                <p className="text-xs text-gray-600">Build muscle and increase strength</p>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl p-4 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:bg-white/90">
                <div className="bg-primary/10 p-2 rounded-lg w-fit mb-3">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1 text-sm">Personal Training</h4>
                <p className="text-xs text-gray-600">One-on-one coaching sessions</p>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl p-4 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:bg-white/90">
                <div className="bg-primary/10 p-2 rounded-lg w-fit mb-3">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1 text-sm">Group Classes</h4>
                <p className="text-xs text-gray-600">Fun and motivating workouts</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
