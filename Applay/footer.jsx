import { MapPin, Phone, Mail, ArrowUp } from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

const Foot = () => {
  return (
    <footer className="bg-[#111827] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Your<span className="text-blue-400">Brand</span>
            </h2>

            <p className="text-sm leading-7 text-gray-400 max-w-xs">
              Building innovative digital experiences with modern technologies
              and creative solutions.
            </p>

            <div className="flex gap-4 mt-6">
              <a href="#" className="hover:text-blue-400 transition">
                <FaFacebookF size={18} />
              </a>
              <a href="#" className="hover:text-pink-400 transition">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="hover:text-blue-400 transition">
                <FaLinkedinIn size={18} />
              </a>
              <a href="#" className="hover:text-white transition">
                <FaGithub size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a href="/" className="hover:text-blue-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-blue-400 transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-blue-400 transition">
                  Services
                </a>
              </li>
              <li>
                <a href="/projects" className="hover:text-blue-400 transition">
                  Projects
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-blue-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Useful Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="/privacy-policy"
                  className="hover:text-blue-400 transition"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-blue-400 transition">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="/faq" className="hover:text-blue-400 transition">
                  FAQs
                </a>
              </li>
              <li>
                <a href="/support" className="hover:text-blue-400 transition">
                  Help & Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Contact Us
            </h3>

            <div className="space-y-4 text-sm">
              <p className="flex items-start gap-3">
                <MapPin size={19} className="text-blue-400 shrink-0" />
                <span>Bengaluru, Karnataka, India</span>
              </p>

              <p className="flex items-center gap-3">
                <Phone size={18} className="text-blue-400 shrink-0" />
                <span>+91 XXXXX XXXXX</span>
              </p>

              <p className="flex items-center gap-3">
                <Mail size={18} className="text-blue-400 shrink-0" />
                <span>your@email.com</span>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400 text-center">
            © {new Date().getFullYear()} YourBrand. All rights reserved.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition"
          >
            Back to top
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Foot;
