import { Button } from "@/components/ui/button";
import { Waves, Dumbbell, Target, Users, ShoppingCart, Clock, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Programs() {
  const programs = [
    {
      icon: Waves,
      title: "Swimming Lessons",
      description: "Professional swimming instruction for all ages and skill levels",
      features: [
        { name: "Beginner to Advanced", included: true },
        { name: "Private & Group Classes", included: true },
        { name: "Competitive Training", included: true },
        { name: "Pool Access Included", included: true },
        { name: "Equipment Provided", included: true }
      ],
      price: "From $45",
      period: "per lesson",
      popular: true,
      buttonText: "Book Lesson"
    },
    {
      icon: Dumbbell,
      title: "Personal Training",
      description: "One-on-one coaching tailored to your fitness goals",
      features: [
        { name: "Custom Workout Plans", included: true },
        { name: "Nutrition Guidance", included: true },
        { name: "Progress Tracking", included: true },
        { name: "Flexible Scheduling", included: true },
        { name: "Equipment Access", included: true }
      ],
      price: "From $80",
      period: "per session",
      popular: false,
      buttonText: "Start Training"
    },
    {
      icon: Users,
      title: "Group Fitness",
      description: "Fun and motivating group workout classes",
      features: [
        { name: "HIIT Classes", included: true },
        { name: "Yoga & Pilates", included: true },
        { name: "Cardio Sessions", included: true },
        { name: "Unlimited Classes", included: true },
        { name: "Beginner Friendly", included: true }
      ],
      price: "From $25",
      period: "per class",
      popular: false,
      buttonText: "Join Class"
    },
    {
      icon: ShoppingCart,
      title: "Equipment Sales",
      description: "Premium gym equipment for home and commercial use",
      features: [
        { name: "Home Gym Setup", included: true },
        { name: "Commercial Equipment", included: true },
        { name: "Expert Consultation", included: true },
        { name: "Installation Service", included: true },
        { name: "Warranty Included", included: true }
      ],
      price: "Contact",
      period: "for Pricing",
      popular: false,
      buttonText: "View Equipment"
    }
  ];

  return (
    <section id="programs" className="relative py-16 sm:py-20 lg:py-24 bg-gray-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gray-50">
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
            <span className="relative z-10">Our Programs</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-6 leading-tight">
            <span className="block">COMPREHENSIVE</span>
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              FITNESS SOLUTIONS
            </span>
          </h2>
          
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
            From swimming lessons to equipment sales, we offer everything you need 
            for your complete fitness journey. Choose the program that fits your goals.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <div 
              key={index}
              className={cn(
                "relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105 border",
                program.popular 
                  ? "border-primary/20 ring-2 ring-primary/10" 
                  : "border-gray-200"
              )}
            >
              {program.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Star className="h-3 w-3 fill-current" />
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className="text-center mb-4">
                <div className="bg-primary/10 p-3 rounded-xl w-fit mx-auto mb-4">
                  <program.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{program.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{program.description}</p>
              </div>

              <div className="space-y-3 mb-6">
                {program.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-3 text-sm">
                    <div className="flex-shrink-0">
                      {feature.included ? (
                        <div className="w-4 h-4 bg-primary/10 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        </div>
                      ) : (
                        <div className="w-4 h-4 bg-gray-200 rounded-full"></div>
                      )}
                    </div>
                    <span className={cn(
                      "text-sm",
                      feature.included ? "text-gray-700" : "text-gray-400"
                    )}>
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <div className="mb-2">
                  <span className="text-2xl font-bold text-primary">{program.price}</span>
                  <span className="text-sm text-gray-600 ml-1">{program.period}</span>
                </div>
                <Button 
                  size="sm" 
                  className={cn(
                    "w-full",
                    program.popular 
                      ? "bg-primary hover:bg-primary/90 text-white" 
                      : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                  )}
                >
                  {program.buttonText}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">Ready to start your fitness journey?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3 text-base font-semibold rounded-xl shadow-lg hover:shadow-primary/25 transition-all duration-300"
            >
              Book a Consultation
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 text-base font-semibold rounded-xl transition-all duration-300"
            >
              View Equipment
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
