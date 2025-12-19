import React from "react";
import logo from '@/assets/logo.png'
import Image from "next/image";
const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Top Section */}
        <div className="flex flex-col items-center gap-6">

          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <Image
            src={logo}
            alt="logo"
            className="w-16 h-16 object-contain"
            />
          </a>

          {/* Navigation */}
          <ul className="flex flex-wrap justify-center gap-6 text-lg">
            <li>
              <a
                href="/"
                className="hover:text-white transition"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/about"
                className="hover:text-white transition"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="/contact"
                className="hover:text-white transition"
              >
                Contact Us
              </a>
            </li>
          </ul>

          {/* Social Icons (Optional) */}
          <div className="flex gap-5 text-xl">
            {/* Uncomment when icons are ready */}
            {/* <a className="hover:text-white transition"><FaFacebook /></a>
            <a className="hover:text-white transition"><FaTwitter /></a>
            <a className="hover:text-white transition"><FaInstagram /></a>
            <a className="hover:text-white transition"><FaYoutube /></a> */}
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8" />

        {/* Bottom Section */}
        <p className="text-center text-sm text-gray-400">
          © 2025 MyApp. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
