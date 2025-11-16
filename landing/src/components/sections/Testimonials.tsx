import { Button } from "@/components/ui/button";
import { Star, Quote, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Swimming Student",
      content: "Keft Fitness transformed my swimming technique completely. The instructors are patient, professional, and truly care about your progress. I went from barely swimming to competing in local meets!",
      rating: 5,
      program: "Swimming Lessons"
    },
    {
      name: "Mike Chen",
      role: "Personal Training Client",
      content: "The personal training at Keft Fitness is exceptional. My trainer created a custom program that fit my schedule and goals perfectly. I've lost 30 pounds and gained incredible strength.",
      rating: 5,
      program: "Personal Training"
    },
    {
      name: "Emily Rodriguez",
      role: "Group Fitness Member",
      content: "The group classes are amazing! The energy is infectious and the instructors make every workout fun. I've made great friends and achieved fitness goals I never thought possible.",
      rating: 5,
      program: "Group Fitness"
    }
  ];

  return (
    <section id="testimonials" className="relative py-16 sm:py-20 lg:py-24 bg-white">
      {/* Background Pattern */}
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
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 backdrop-blur-md border border-primary/20 rounded-full px-4 py-2 text-sm font-medium text-primary mb-6 relative overflow-hidden">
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
            <span className="relative z-10">Testimonials</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-6 leading-tight">
            <span className="block">WHAT OUR</span>
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              MEMBERS SAY
            </span>
          </h2>
          
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
            Don't just take our word for it. Hear from our amazing members who have 
            transformed their lives with our comprehensive fitness programs.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="group relative bg-white/90 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02] hover:-translate-y-2 overflow-hidden"
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Quote Icon */}
              <div className="relative z-10 flex items-center justify-between mb-6">
                <div className="bg-gradient-to-br from-primary/20 to-primary/10 p-3 rounded-2xl shadow-sm">
                  <Quote className="h-6 w-6 text-primary" />
                </div>
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current drop-shadow-sm" />
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10 mb-6">
                <p className="text-gray-800 leading-relaxed text-base font-medium italic">
                  "{testimonial.content}"
                </p>
              </div>

              {/* Program Badge */}
              <div className="relative z-10 inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-primary/5 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-primary/20">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                {testimonial.program}
              </div>

              {/* Author */}
              <div className="relative z-10 border-t border-gray-100/50 pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-lg">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-base">{testimonial.name}</div>
                    <div className="text-gray-600 text-sm font-medium">{testimonial.role}</div>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-primary/5 to-transparent rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-tr from-primary/5 to-transparent rounded-full opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="relative bg-gradient-to-br from-white via-white to-primary/5 rounded-3xl p-8 mb-12 border border-white/20 shadow-xl overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-30">
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(10, 46, 93, 0.05) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(10, 46, 93, 0.05) 1px, transparent 1px)
                `,
                backgroundSize: '20px 20px'
              }}
            />
          </div>
          
          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="text-4xl font-black text-primary mb-3 group-hover:scale-110 transition-transform duration-300">500+</div>
              <div className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Happy Members</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-black text-primary mb-3 group-hover:scale-110 transition-transform duration-300">4.9★</div>
              <div className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Average Rating</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-black text-primary mb-3 group-hover:scale-110 transition-transform duration-300">5+</div>
              <div className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Years Experience</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-black text-primary mb-3 group-hover:scale-110 transition-transform duration-300">100%</div>
              <div className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Success Rate</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="relative text-center">
          <div className="relative bg-gradient-to-br from-white via-white to-primary/5 rounded-3xl p-12 border border-white/20 shadow-xl overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-20">
              <div 
                className="absolute inset-0"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(10, 46, 93, 0.05) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(10, 46, 93, 0.05) 1px, transparent 1px)
                  `,
                  backgroundSize: '20px 20px'
                }}
              />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-3xl sm:text-4xl font-black text-gray-900 mb-6 leading-tight">
                Ready to Join Our 
                <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Success Stories?
                </span>
              </h3>
              <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto font-medium">
                Start your transformation journey today with our comprehensive fitness programs
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white px-10 py-4 text-lg font-bold rounded-2xl shadow-2xl hover:shadow-primary/30 transition-all duration-300 group transform hover:scale-105"
                >
                  Start Your Journey
                  <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 border-primary/30 text-primary hover:bg-primary hover:text-white px-10 py-4 text-lg font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm bg-white/50"
                >
                  Read More Reviews
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
