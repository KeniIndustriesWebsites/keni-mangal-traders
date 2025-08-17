"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Globe, Clock, MessageCircle } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function ContactPage() {
  const heroAnimation = useScrollAnimation()
  const contactMethodsAnimation = useScrollAnimation()
  const businessInfoAnimation = useScrollAnimation()
  const faqAnimation = useScrollAnimation()
  const mapAnimation = useScrollAnimation()

  const contactMethods = [
    {
      icon: <Phone className="h-8 w-8 text-red-600" />,
      title: "Call Us",
      details: ["+91-8295854053", "+91-9053154053"],
      description: "Speak directly with our team for immediate assistance",
    },
    {
      icon: <Mail className="h-8 w-8 text-blue-600" />,
      title: "Email Us",
      details: ["contact.mangaltrading@gmail.com"],
      description: "Send us your requirements and get detailed responses",
    },
    {
      icon: <MapPin className="h-8 w-8 text-green-600" />,
      title: "Visit Our Office",
      details: ["S/F New No - 206, Old No.28/2-C-B", "Shahdara, New Delhi, 110032"],
      description: "See our product samples and discuss your project",
    },
    {
      icon: <Globe className="h-8 w-8 text-purple-600" />,
      title: "Online",
      details: ["www.mangaltrading.com"],
      description: "Browse our complete product catalog online",
    },
  ]

  const businessHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 7:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 6:00 PM" },
    { day: "Sunday", hours: "10:00 AM - 4:00 PM" },
  ]

  const faqs = [
    {
      question: "Do you provide free site measurement?",
      answer: "Yes, we provide free site visits and measurements for all projects in Delhi NCR.",
    },
    {
      question: "What is your warranty policy?",
      answer:
        "We offer comprehensive warranty on all our products and installation services. Warranty period varies by product type.",
    },
    {
      question: "How long does installation take?",
      answer:
        "Installation time depends on the project size and complexity. Typically, residential projects take 2-5 days.",
    },
    {
      question: "Do you work on weekends?",
      answer: "Yes, we can schedule installations on weekends based on availability and customer preference.",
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
            <Badge className="mb-4 bg-gradient-to-r from-red-500 to-blue-600 text-white">Contact Us</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Get In <span className="text-red-600">Touch</span> With Us
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to transform your space? Contact us today for a free consultation and personalized quote
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={contactMethodsAnimation.ref} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ease-out ${
                  contactMethodsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card className="text-center">
                  <CardContent className="p-6">
                    <div className="flex justify-center mb-4">{method.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{method.title}</h3>
                    <div className="space-y-1 mb-3">
                      {method.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-700 font-medium break-all">
                          {detail}
                        </p>
                      ))}
                    </div>
                    <p className="text-sm text-gray-600">{method.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Info */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={businessInfoAnimation.ref} className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Business Hours",
                icon: <Clock className="h-6 w-6 text-red-600 mr-2" />,
                content: businessHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center p-2 rounded">
                    <span className="text-gray-700">{schedule.day}</span>
                    <span className="font-medium text-gray-900">{schedule.hours}</span>
                  </div>
                )),
              },
              {
                title: "Company Details",
                content: [
                  { label: "Proprietor:", value: "Mangal Singh" },
                  { label: "GSTIN:", value: "07HHRPS5212P1ZE" },
                  { label: "Established:", value: "2015" },
                  { label: "Service Area:", value: "Delhi NCR" },
                ].map((detail, index) => (
                  <div key={index} className="p-2 rounded">
                    <span className="font-medium text-gray-700">{detail.label}</span>
                    <span className="ml-2 text-gray-900">{detail.value}</span>
                  </div>
                )),
              },
            ].map((section, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ease-out ${
                  businessInfoAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {section.icon}
                      <h3 className="text-xl font-semibold text-gray-900">{section.title}</h3>
                    </div>
                    <div className="space-y-3">{section.content}</div>
                  </CardContent>
                </Card>
              </div>
            ))}

            <div
              className={`transition-all duration-700 ease-out ${
                businessInfoAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              <Card className="bg-gradient-to-r from-red-500 to-blue-600 text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Need Immediate Assistance?</h3>
                  <p className="mb-4">Call us now for urgent requirements or emergency services</p>
                  <div className="space-y-2">
                    <Button variant="secondary" className="w-full bg-white text-red-600 hover:bg-gray-100" asChild>
                      <a href="tel:+918295854053">
                        <Phone className="h-4 w-4 mr-2" />
                        Call: +91-8295854053
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full border-white text-white hover:bg-white hover:text-red-600 bg-transparent"
                      asChild
                    >
                      <a
                        href="https://wa.me/918295854053?text=Hello%20Mangal%20Trading,%20I%20would%20like%20to%20inquire%20about%20your%20services"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-4 w-4 mr-2" />
                        WhatsApp Chat
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={faqAnimation.ref}
            className={`text-center mb-16 transition-all duration-800 ease-out ${
              faqAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked <span className="text-red-600">Questions</span>
            </h2>
            <p className="text-lg text-gray-600">Quick answers to common questions about our services</p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ease-out ${
                  faqAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                    <p className="text-gray-600">{faq.answer}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={mapAnimation.ref}
            className={`text-center mb-16 transition-all duration-800 ease-out ${
              mapAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Visit Our <span className="text-blue-600">Showroom</span>
            </h2>
            <p className="text-lg text-gray-600">
              See our products in person and discuss your project with our experts
            </p>
          </div>

          <div
            className={`transition-all duration-800 ease-out ${
              mapAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <Card className="overflow-hidden">
              <div className="bg-gray-200 h-96 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">Mangal Trading Showroom</h3>
                  <p className="text-gray-600">
                    S/F New No - 206, Old No.28/2-C-B,
                    <br />
                    Gali No 5, Ambedkar Park, Shamshan Ghat,
                    <br />
                    Jwala Nagar Chowk, Shahdara, New Delhi, 110032
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
