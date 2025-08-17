"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight, Star } from "lucide-react"
import Link from "next/link"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function ServicesPage() {
  const heroAnimation = useScrollAnimation()
  const servicesAnimation = useScrollAnimation()
  const additionalAnimation = useScrollAnimation()
  const processAnimation = useScrollAnimation()
  const ctaAnimation = useScrollAnimation()

  const services = [
    {
      title: "Wooden Flooring Installation",
      description: "Professional installation of hardwood, engineered wood, and laminate flooring",
      features: [
        "Premium hardwood selection",
        "Expert installation",
        "Finishing and polishing",
        "Maintenance guidance",
      ],
      icon: "🪵",
    },
    {
      title: "Vinyl Flooring Solutions",
      description: "Durable and stylish vinyl flooring for residential and commercial spaces",
      features: ["Luxury vinyl planks", "Sheet vinyl installation", "Waterproof options", "Easy maintenance"],
      icon: "🏠",
    },
    {
      title: "Venetian & Vertical Blinds",
      description: "Elegant window treatments for privacy and light control",
      features: ["Custom measurements", "Premium materials", "Motorized options", "Professional installation"],
      icon: "🪟",
    },
    {
      title: "Awnings Installation",
      description: "Weather-resistant awnings for outdoor spaces and commercial establishments",
      features: ["Retractable awnings", "Fixed canopies", "Weather-resistant fabric", "Custom designs"],
      icon: "☂️",
    },
    {
      title: "PVC Flooring",
      description: "Cost-effective and maintenance-free PVC flooring solutions",
      features: ["Anti-slip surface", "Chemical resistant", "Easy to clean", "Long-lasting durability"],
      icon: "🔧",
    },
    {
      title: "Aluminum Doors & Partitions",
      description: "Modern aluminum doors and partition systems for contemporary spaces",
      features: ["Sliding doors", "Partition walls", "Powder coating", "Custom fabrication"],
      icon: "🚪",
    },
  ]

  const additionalServices = [
    "Free site consultation and measurement",
    "3D design visualization",
    "Material sourcing and procurement",
    "Project management and coordination",
    "Post-installation maintenance",
    "Warranty and after-sales support",
  ]

  const process = [
    {
      step: "1",
      title: "Consultation",
      description: "Free site visit and requirement analysis",
    },
    {
      step: "2",
      title: "Design & Quote",
      description: "Detailed proposal with 3D visualization",
    },
    {
      step: "3",
      title: "Material Selection",
      description: "Choose from our premium product range",
    },
    {
      step: "4",
      title: "Installation",
      description: "Professional installation by expert team",
    },
    {
      step: "5",
      title: "Quality Check",
      description: "Final inspection and customer approval",
    },
  ]

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-red-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={heroAnimation.ref}
            className={`text-center mb-16 transition-all duration-1000 ease-out ${
              heroAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Badge className="mb-4 bg-gradient-to-r from-red-500 to-blue-600 text-white">Our Services</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Professional <span className="text-red-600">Flooring</span> &{" "}
              <span className="text-blue-600">Interior</span> Services
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions for all your flooring and interior needs with expert installation and premium
              materials
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={servicesAnimation.ref}
            className={`text-center mb-16 transition-all duration-800 ease-out ${
              servicesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-red-600">Specialties</span>
            </h2>
            <p className="text-lg text-gray-600">Expert services tailored to your specific requirements</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ease-out ${
                  servicesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="text-4xl mb-4">{service.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>

                    <ul className="space-y-2 mb-4">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Button className="w-full bg-gradient-to-r from-red-500 to-blue-600 hover:from-red-600 hover:to-blue-700">
                      Get Quote <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={additionalAnimation.ref} className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className={`transition-all duration-800 ease-out ${
                additionalAnimation.isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Additional <span className="text-blue-600">Services</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Beyond our core offerings, we provide comprehensive support services to ensure your complete
                satisfaction
              </p>

              <div className="grid gap-4">
                {additionalServices.map((service, index) => (
                  <div key={index} className="flex items-center p-2 rounded">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-red-500 to-blue-600 hover:from-red-600 hover:to-blue-700"
                  >
                    Schedule Consultation
                  </Button>
                </Link>
              </div>
            </div>

            <div
              className={`transition-all duration-800 ease-out ${
                additionalAnimation.isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-6">Why Choose Our Services?</h3>

                  <div className="space-y-6">
                    {[
                      { title: "Expert Craftsmanship", desc: "Skilled professionals with years of experience" },
                      { title: "Premium Materials", desc: "Only the finest quality materials from trusted suppliers" },
                      {
                        title: "Timely Completion",
                        desc: "Projects completed on schedule without compromising quality",
                      },
                      { title: "Competitive Pricing", desc: "Best value for money with transparent pricing" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-start p-2 rounded">
                        <Star className="h-6 w-6 text-yellow-500 mr-3 mt-1" />
                        <div>
                          <h4 className="font-semibold text-gray-900">{item.title}</h4>
                          <p className="text-gray-600">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={processAnimation.ref}
            className={`text-center mb-16 transition-all duration-800 ease-out ${
              processAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-red-600">Process</span>
            </h2>
            <p className="text-lg text-gray-600">Simple and transparent process from consultation to completion</p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {process.map((step, index) => (
              <div
                key={index}
                className={`text-center relative transition-all duration-700 ease-out ${
                  processAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-red-200 to-blue-200 transform translate-x-4"></div>
                )}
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
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Contact us today for a free consultation and personalized quote for your project
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="bg-white text-red-600 hover:bg-gray-100">
                  Get Free Consultation
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-red-600 bg-transparent"
              >
                Call: +91-8295854053
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
