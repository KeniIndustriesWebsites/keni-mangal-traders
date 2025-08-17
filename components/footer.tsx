import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">MT</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Mangal Trading</h3>
                <p className="text-sm text-gray-400">Floor & Wall Coverings</p>
              </div>
            </div>
            <p className="text-gray-400">
              Your trusted partner for premium flooring and interior solutions in New Delhi.
            </p>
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
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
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
            <h4 className="text-lg font-semibold mb-4">Services</h4>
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
            <div className="space-y-2 text-gray-400">
              <p>New Delhi, India</p>
              <p>+91-8295854053</p>
              <p>contact.mangaltrading@gmail.com</p>
              <p>GSTIN: 07HHRPS5212P1ZE</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Mangal Trading. All rights reserved. | Proprietor: Mangal Singh</p>
        </div>
      </div>
    </footer>
  )
}
