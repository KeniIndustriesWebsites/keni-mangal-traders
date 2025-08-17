"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Users, Award, MapPin, Phone, Mail } from "lucide-react"
import Link from "next/link"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function AboutPage() {
  const heroAnimation = useScrollAnimation()
  const ownerAnimation = useScrollAnimation()
  const valuesAnimation = useScrollAnimation()
  const contactAnimation = useScrollAnimation()

  const values = [
    {
      icon: <Award className="h-8 w-8 text-red-600" />,
      title: "Quality First",
      description: "We never compromise on quality and use only premium materials from trusted suppliers.",
    },
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "Customer Focus",
      description: "Our customers are at the heart of everything we do. We listen, understand, and deliver.",
    },
    {
      icon: <Star className="h-8 w-8 text-yellow-600" />,
      title: "Excellence",
      description: "We strive for excellence in every project, from planning to final installation.",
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
            <Badge className="mb-4 bg-gradient-to-r from-red-500 to-blue-600 text-white">About Us</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-red-600">Mangal Trading</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your trusted partner in premium flooring and interior solutions since 2015
            </p>
          </div>
        </div>
      </section>

      {/* Owner Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ownerAnimation.ref} className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className={`transition-all duration-800 ease-out ${
                ownerAnimation.isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Meet Our <span className="text-blue-600">Proprietor</span>
              </h2>
              <h3 className="text-2xl font-semibold text-red-600 mb-4">Mangal Singh</h3>
              <p className="text-lg text-gray-600 mb-6">
                With over a decade of experience in the flooring and interior industry, Mangal Singh founded M/s Mangal
                Trading with a vision to provide premium quality products and exceptional service to customers across
                Delhi NCR.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                His expertise in understanding customer needs and commitment to quality has made Mangal Trading a
                trusted name in the industry. Under his leadership, the company has successfully completed over 500
                projects, ranging from residential homes to commercial establishments.
              </p>
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">10+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">500+</div>
                  <div className="text-sm text-gray-600">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">100%</div>
                  <div className="text-sm text-gray-600">Customer Satisfaction</div>
                </div>
              </div>
            </div>
            <div
              className={`transition-all duration-800 ease-out ${
                ownerAnimation.isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250817-WA0012.jpg-HId8AT2ddbXFAoRPIJLoJrrbmrMK63.jpeg"
                alt="Mangal Trading Business Card"
                className="w-full rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={valuesAnimation.ref}
            className={`text-center mb-16 transition-all duration-800 ease-out ${
              valuesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-red-600">Values</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide us in delivering exceptional service and building lasting relationships
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {values.map((value, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ease-out ${
                  valuesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <Card className="text-center">
                  <CardContent className="p-6">
                    <div className="flex justify-center mb-4">{value.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-gradient-to-br from-red-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={contactAnimation.ref}
            className={`text-center mb-16 transition-all duration-800 ease-out ${
              contactAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get In <span className="text-red-600">Touch</span>
            </h2>
            <p className="text-lg text-gray-600">Ready to start your next project? We're here to help!</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <MapPin className="h-12 w-12 text-red-600 mx-auto mb-4" />,
                title: "Visit Our Office",
                content: "S/F New No - 206, Old No.28/2-C-B,\nGali No 5, Ambedkar Park,\nShahdara, New Delhi, 110032",
              },
              {
                icon: <Phone className="h-12 w-12 text-blue-600 mx-auto mb-4" />,
                title: "Call Us",
                content: "+91-8295854053\n+91-9053154053\nMon-Sat: 9:00 AM - 7:00 PM",
              },
              {
                icon: <Mail className="h-12 w-12 text-green-600 mx-auto mb-4" />,
                title: "Email Us",
                content: "contact.mangaltrading@gmail.com\nGSTIN: 07HHRPS5212P1ZE\nQuick response guaranteed",
              },
            ].map((contact, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ease-out ${
                  contactAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <Card className="text-center">
                  <CardContent className="p-6">
                    <div>{contact.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{contact.title}</h3>
                    <p className="text-gray-600 whitespace-pre-line break-all">{contact.content}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          <div
            className={`text-center mt-12 transition-all duration-800 ease-out ${
              contactAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "450ms" }}
          >
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-gradient-to-r from-red-500 to-blue-600 hover:from-red-600 hover:to-blue-700"
              >
                Contact Us Today
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
