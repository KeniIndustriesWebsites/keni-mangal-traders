"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight, Package } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function ProductsPage() {
  const heroAnimation = useScrollAnimation()
  const productsAnimation = useScrollAnimation()
  const pvcAnimation = useScrollAnimation()
  const processAnimation = useScrollAnimation()
  const ctaAnimation = useScrollAnimation()

  const mainProducts = [
    {
      title: "Wooden Flooring",
      description: "Premium hardwood, engineered wood, and laminate flooring solutions",
      features: [
        "Premium hardwood selection",
        "Expert installation",
        "Finishing and polishing",
        "Maintenance guidance",
      ],
      icon: "🪵",
      image: "/oak-hardwood-flooring.png",
    },
    {
      title: "Vinyl Flooring",
      description: "Durable and stylish vinyl flooring for residential and commercial spaces",
      features: ["Luxury vinyl planks", "Sheet vinyl installation", "Waterproof options", "Easy maintenance"],
      icon: "🏠",
      image: "/vinyl-flooring-samples.png",
    },
    {
      title: "Venetian & Vertical Blinds",
      description: "Elegant window treatments for privacy and light control",
      features: ["Custom measurements", "Premium materials", "Motorized options", "Professional installation"],
      icon: "🪟",
      image: "/venetian-vertical-blinds.png",
    },
    {
      title: "Awnings Installation",
      description: "Weather-resistant awnings for outdoor spaces and commercial establishments",
      features: ["Retractable awnings", "Fixed canopies", "Weather-resistant fabric", "Custom designs"],
      icon: "☂️",
      image: "/outdoor-awnings-installation.png",
    },
    {
      title: "PVC Flooring",
      description: "Cost-effective and maintenance-free PVC flooring solutions",
      features: ["Anti-slip surface", "Chemical resistant", "Easy to clean", "Long-lasting durability"],
      icon: "🔧",
      image: "/pvc-flooring-installation.png",
    },
    {
      title: "Aluminum Doors & Partitions",
      description: "Modern aluminum doors and partition systems for contemporary spaces",
      features: ["Sliding doors", "Partition walls", "Powder coating", "Custom fabrication"],
      icon: "🚪",
      image: "/modern-aluminum-doors.png",
    },
  ]

  const pvcPanelCollections = [
    {
      title: "Wood Grain Series",
      description: "Authentic wood textures with the durability of PVC",
      styles: ["Oak Wood Grain", "Walnut Wood Grain", "Teak Wood Grain", "Pine Wood Grain"],
      colors: ["Natural Oak", "Dark Walnut", "Golden Teak", "Light Pine", "Mahogany", "Cherry Wood"],
      finishes: ["Matte Finish", "Semi-Gloss", "Textured Surface"],
      image: "https://www.nerolac.com/sites/default/files/2024-06/PVC-Ceiling-with-Wood-Effect-_0.webp",
    },
    {
      title: "Stone Effect Series",
      description: "Natural stone appearance with easy maintenance",
      styles: ["Marble Effect", "Granite Effect", "Slate Effect", "Brick Effect"],
      colors: ["White Marble", "Black Granite", "Grey Slate", "Red Brick", "Beige Stone", "Charcoal"],
      finishes: ["Smooth Finish", "Textured Stone", "Polished Surface"],
      image: "/stone-effect-pvc-panels.png",
    },
    {
      title: "Decorative Pattern Series",
      description: "Unique patterns and designs for modern interiors",
      styles: ["Geometric Patterns", "Floral Designs", "Abstract Art", "3D Textured"],
      colors: ["Multi-Color", "Monochrome", "Metallic Accents", "Pastel Shades", "Bold Colors"],
      finishes: ["Glossy Finish", "Embossed Texture", "Metallic Coating"],
      image: "/decorative-pattern-pvc-panels.png",
    },
    {
      title: "Plain Color Series",
      description: "Solid colors for minimalist and contemporary designs",
      styles: ["Solid Colors", "Two-Tone Combinations", "Gradient Effects"],
      colors: ["Pure White", "Cream", "Light Grey", "Dark Grey", "Beige", "Off-White", "Ivory", "Pearl White"],
      finishes: ["Matte Finish", "Satin Finish", "High Gloss"],
      image: "/plain-color-pvc-panels.png",
    },
  ]

  const process = [
    {
      step: "1",
      title: "Consultation",
      description: "Free site visit and requirement analysis",
    },
    {
      step: "2",
      title: "Product Selection",
      description: "Choose from our extensive product catalog",
    },
    {
      step: "3",
      title: "Quotation",
      description: "Detailed quote with material specifications",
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
            <Badge className="mb-4 bg-gradient-to-r from-red-500 to-blue-600 text-white">Our Products</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Premium <span className="text-red-600">Flooring</span> & <span className="text-blue-600">Interior</span>{" "}
              Products
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive range of flooring and interior solutions with expert installation and premium materials
            </p>
          </div>
        </div>
      </section>

      {/* Main Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={productsAnimation.ref}
            className={`text-center mb-16 transition-all duration-800 ease-out ${
              productsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-red-600">Product</span> Range
            </h2>
            <p className="text-lg text-gray-600">Quality products tailored to your specific requirements</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainProducts.map((product, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ease-out ${
                  productsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="text-4xl mb-4">{product.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{product.title}</h3>
                    <p className="text-gray-600 mb-4">{product.description}</p>

                    <ul className="space-y-2 mb-4">
                      {product.features.map((feature, idx) => (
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

      {/* PVC Wall Paneling Collections */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={pvcAnimation.ref}
            className={`text-center mb-16 transition-all duration-800 ease-out ${
              pvcAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <Badge className="mb-4 bg-gradient-to-r from-green-500 to-teal-600 text-white">
              <Package className="mr-2 h-4 w-4" />
              PVC Wall Paneling
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Extensive <span className="text-green-600">PVC Panel</span> Collections
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover our comprehensive range of PVC wall panels with various styles, colors, and finishes to suit
              every interior design need
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {pvcPanelCollections.map((collection, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ease-out ${
                  pvcAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="relative h-64 mb-6 rounded-lg overflow-hidden">
                      <Image
                        src={collection.image || "/placeholder.svg"}
                        alt={collection.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">{collection.title}</h3>
                    <p className="text-gray-600 mb-6">{collection.description}</p>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Available Styles:</h4>
                        <div className="flex flex-wrap gap-2">
                          {collection.styles.map((style, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {style}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Color Options:</h4>
                        <div className="flex flex-wrap gap-2">
                          {collection.colors.map((color, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {color}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Finish Types:</h4>
                        <div className="flex flex-wrap gap-2">
                          {collection.finishes.map((finish, idx) => (
                            <Badge key={idx} className="text-xs bg-blue-100 text-blue-800">
                              {finish}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Button className="w-full mt-6 bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700">
                      Get Quote <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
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
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Transform Your Space?</h2>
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
                asChild
              >
                <a href="tel:+918295854053">Call: +91-8295854053</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
