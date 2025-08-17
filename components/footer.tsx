import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, Globe } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-08-17%20at%2015.01.10-yQtEPhGZdXrGEQFf1x79HwgPKUOMA7.jpeg"
                alt="Mangal Trading Logo"
                width={120}
                height={40}
                className="h-10 w-auto object-contain bg-white rounded px-2 py-1"
              />
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted partner for premium flooring and interior solutions in Delhi NCR.
            </p>
            <p className="text-sm text-gray-500">Proprietor: Mangal Singh</p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Wooden Floorings</li>
              <li>Vinyl Floorings</li>
              <li>Venetian Blinds</li>
              <li>PVC Floorings</li>
              <li>Aluminum Doors</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-red-500" />
                <span className="text-sm">Shahdara, New Delhi, 110032</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-green-500" />
                <a href="tel:+918295854053" className="hover:text-white transition-colors">
                  +91-8295854053
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-500" />
                <a
                  href="mailto:contact.mangaltrading@gmail.com"
                  className="hover:text-white transition-colors break-all"
                >
                  contact.mangaltrading@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4 text-purple-500" />
                <span className="text-sm">GSTIN: 07HHRPS5212P1ZE</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Mangal Trading. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
