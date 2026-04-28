import Link from 'next/link';
import { Scale, Globe, Share2, MessageSquare, AtSign, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-secondary p-1.5 rounded-lg">
                <Scale className="h-6 w-6 text-primary" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                BookMy<span className="text-secondary">Lawyer</span>
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              India's leading platform for finding and booking verified legal experts. We make legal consultation accessible, affordable, and transparent.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-primary-light p-2 rounded-full hover:bg-secondary transition-colors">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="bg-primary-light p-2 rounded-full hover:bg-secondary transition-colors">
                <Share2 className="h-5 w-5" />
              </a>
              <a href="#" className="bg-primary-light p-2 rounded-full hover:bg-secondary transition-colors">
                <MessageSquare className="h-5 w-5" />
              </a>
              <a href="#" className="bg-primary-light p-2 rounded-full hover:bg-secondary transition-colors">
                <AtSign className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-secondary">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/lawyers" className="text-gray-400 hover:text-white transition-colors">Find a Lawyer</Link></li>
              <li><Link href="/categories" className="text-gray-400 hover:text-white transition-colors">Practice Areas</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/blog" className="text-gray-400 hover:text-white transition-colors">Legal Resources</Link></li>
              <li><Link href="/careers" className="text-gray-400 hover:text-white transition-colors">Join as Lawyer</Link></li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-secondary">Practice Areas</h4>
            <ul className="space-y-4">
              <li><Link href="/categories/family" className="text-gray-400 hover:text-white transition-colors">Family Law</Link></li>
              <li><Link href="/categories/criminal" className="text-gray-400 hover:text-white transition-colors">Criminal Law</Link></li>
              <li><Link href="/categories/corporate" className="text-gray-400 hover:text-white transition-colors">Corporate Law</Link></li>
              <li><Link href="/categories/real-estate" className="text-gray-400 hover:text-white transition-colors">Real Estate Law</Link></li>
              <li><Link href="/categories/cyber-crime" className="text-gray-400 hover:text-white transition-colors">Cyber Crime</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-secondary">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="h-5 w-5 text-secondary shrink-0" />
                <span>123, Legal Plaza, Connaught Place, New Delhi - 110001</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <span>support@bookmylawyer.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2026 BookMyLawyer India. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
