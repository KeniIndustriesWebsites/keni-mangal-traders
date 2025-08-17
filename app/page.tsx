"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Star, CheckCircle, Users, Award, Clock } from "lucide-react"
import Link from "next/link"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function HomePage() {
  const heroAnimation = useScrollAnimation()
  const featuresAnimation = useScrollAnimation()
  const servicesAnimation = useScrollAnimation()
  const testimonialsAnimation = useScrollAnimation()
  const ctaAnimation = useScrollAnimation()

  const features = [
    {
      icon: <CheckCircle className="h-8 w-8 text-green-600" />,
      title: "Quality Assured",
      description: "Premium materials with guaranteed quality standards",
    },
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "Expert Team",
      description: "Experienced professionals with years of expertise",
    },
    {
      icon: <Award className="h-8 w-8 text-red-600" />,
      title: "Trusted Brand",
      description: "500+ satisfied customers across Delhi NCR",
    },
    {
      icon: <Clock className="h-8 w-8 text-purple-600" />,
      title: "Timely Delivery",
      description: "On-time project completion with efficient service",
    },
  ]

  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Homeowner",
      content: "Excellent quality wooden flooring! The team was professional and completed the work on time.",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      role: "Interior Designer",
      content: "Best vinyl flooring supplier in Delhi. Great variety and competitive prices.",
      rating: 5,
    },
    {
      name: "Amit Singh",
      role: "Contractor",
      content: "Reliable partner for all our flooring needs. Quality products and excellent service.",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-blue-50"></div>
        <div className="absolute inset-0 bg-[url('/modern-flooring-showroom.png')] bg-cover bg-center opacity-10"></div>

        <div
          ref={heroAnimation.ref}
          className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ease-out ${
            heroAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <Badge className="mb-4 bg-gradient-to-r from-red-500 to-blue-600 text-white">GSTIN: 07HHRPS5212P1ZE</Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
                Mangal Trading
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-4 max-w-3xl mx-auto">
              Trader and Supplier: Various Floor & Wall Coverings
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
              Manufacturing & Trading of Premium Flooring Solutions, Blinds, Awnings, and Interior Products
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/services">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-red-500 to-blue-600 hover:from-red-600 hover:to-blue-700"
                >
                  Explore Services <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-red-500 text-red-600 hover:bg-red-50 bg-transparent"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={featuresAnimation.ref}
            className={`text-center mb-16 transition-all duration-800 ease-out ${
              featuresAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-red-600">Mangal Trading</span>?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We deliver excellence in every project with our commitment to quality and customer satisfaction
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ease-out ${
                  featuresAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <Card className="text-center">
                  <CardContent className="p-6">
                    <div className="flex justify-center mb-4">{feature.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Services Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={servicesAnimation.ref}
            className={`text-center mb-16 transition-all duration-800 ease-out ${
              servicesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-blue-600">Specialties</span>
            </h2>
            <p className="text-lg text-gray-600">Premium quality products for all your flooring and interior needs</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                emoji: "🪵",
                title: "Wooden Floorings",
                desc: "Premium hardwood and engineered wood flooring solutions",
              },
              { emoji: "🏠", title: "Vinyl Floorings", desc: "Durable and stylish vinyl flooring with modern designs" },
              {
                emoji: "🪟",
                title: "Blinds & Awnings",
                desc: "Elegant window treatments and outdoor shading solutions",
              },
            ].map((service, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ease-out ${
                  servicesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="text-4xl mb-4">{service.emoji}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.desc}</p>
                    <Link href="/services" className="text-red-600 hover:text-red-700 font-medium">
                      Learn More →
                    </Link>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          <div
            className={`text-center mt-12 transition-all duration-800 ease-out ${
              servicesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "600ms" }}
          >
            <Link href="/services">
              <Button
                size="lg"
                variant="outline"
                className="border-blue-500 text-blue-600 hover:bg-blue-50 bg-transparent"
              >
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={testimonialsAnimation.ref}
            className={`text-center mb-16 transition-all duration-800 ease-out ${
              testimonialsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our <span className="text-red-600">Clients Say</span>
            </h2>
            <p className="text-lg text-gray-600">Trusted by hundreds of satisfied customers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ease-out ${
                  testimonialsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-500 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            ref={ctaAnimation.ref}
            className={`transition-all duration-1000 ease-out ${
              ctaAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Transform Your Space?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Get in touch with us today for a free consultation and quote
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="bg-white text-red-600 hover:bg-gray-100">
                  Get Free Quote
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-red-600 bg-transparent"
              >
                Call Now: +91-8295854053
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
