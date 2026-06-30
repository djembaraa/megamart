import { Apple, Play, Phone, Mail } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-[#0e74b5] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">MegaMart</h2>
          <div className="space-y-4 text-blue-100 text-sm">
            <p className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer">
              <span className="p-2 bg-blue-500 rounded-full"><Mail size={16} /></span>
              Contact Us
            </p>
            <p className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer">
              <span className="p-2 bg-blue-500 rounded-full"><Phone size={16} /></span>
              WhatsApp<br />+1 202-918-2132
            </p>
            <p className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer">
              <span className="p-2 bg-blue-500 rounded-full"><Phone size={16} /></span>
              Call Us<br />+1 202-918-2132
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold text-lg">Download App</h4>
            <div className="flex gap-3">
              <Button variant="secondary" className="bg-black hover:bg-black/80 text-white rounded-xl shadow-lg hover:-translate-y-1 transition-all h-auto py-2 px-4 border-none flex gap-2">
                <Apple size={24} />
                <div className="text-left leading-tight">
                  <div className="text-[10px] text-gray-300">Download on the</div>
                  <div className="font-semibold text-sm">App Store</div>
                </div>
              </Button>
              <Button variant="secondary" className="bg-black hover:bg-black/80 text-white rounded-xl shadow-lg hover:-translate-y-1 transition-all h-auto py-2 px-4 border-none flex gap-2">
                <Play size={24} />
                <div className="text-left leading-tight">
                  <div className="text-[10px] text-gray-300">GET IT ON</div>
                  <div className="font-semibold text-sm">Google Play</div>
                </div>
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-semibold border-b border-blue-400 pb-2 inline-block">Most Popular Categories</h3>
          <ul className="space-y-3 text-sm text-blue-100">
            {['Staples', 'Beverages', 'Personal Care', 'Home Care', 'Baby Care', 'Vegetables & Fruits', 'Snacks & Foods', 'Dairy & Bakery'].map(item => (
              <li key={item} className="hover:text-white hover:translate-x-1 transition-transform cursor-pointer flex items-center before:content-[''] before:w-1.5 before:h-1.5 before:bg-blue-400 before:rounded-full before:mr-2">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-semibold border-b border-blue-400 pb-2 inline-block">Customer Services</h3>
          <ul className="space-y-3 text-sm text-blue-100">
            {['About Us', 'Terms & Conditions', 'FAQ', 'Privacy Policy', 'E-waste Policy', 'Cancellation & Return Policy'].map(item => (
              <li key={item} className="hover:text-white hover:translate-x-1 transition-transform cursor-pointer flex items-center before:content-[''] before:w-1.5 before:h-1.5 before:bg-blue-400 before:rounded-full before:mr-2">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 mt-16 pt-6 border-t border-blue-500 text-center text-sm text-blue-200">
        © 2026 All rights reserved. Reliance Retail Ltd.
      </div>
    </footer>
  );
}
