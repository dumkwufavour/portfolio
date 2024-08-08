import Link from "next/link";
import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-warm py-6 border-t-4 rounded-lg animate-border bottom-0 left-0 w-full z-50 bg-primary">
      <div className="container mx-auto px-16">
        <div className="flex flex-wrap justify-between">
          <div className="w-full sm:w-1/2 md:w-1/2 mb-6">
            <h5 className="text-lg font-semibold mb-4 text-warm">
              Quick Links
            </h5>
            <ul className="text-sm">
              <li>
                <Link href="/about" className="text-warm hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-warm hover:underline">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-warm hover:underline">
                  Contact
                </Link>
              </li>
              {/* <li>
                <Link href="#" className="text-warm hover:underline">
                  Mission
                </Link>
              </li> */}
              {/* <li>
                <Link href="#" className="text-warm hover:underline">
                  FAQ
                </Link>
              </li> */}
            </ul>
          </div>
          <div className="w-full sm:w-1/2 md:w-1/4 mb-6">
            <h5 className="text-lg font-semibold mb-4 text-warm">Follow Us</h5>
            <ul className="flex space-x-4 text-warm">
              <li>
                <Link
                  href="https://www.facebook.com/favour.dumkwu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  <FaFacebook size="1.5em" />
                </Link>
              </li>
              <li>
                <Link
                  href="https://x.com/dumkwu_favour"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  <FaTwitter size="1.5em" />
                </Link>
              </li>
              {/* <li>
                <Link
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  <FaInstagram size="1.5em" />
                </Link>
              </li> */}
              <li>
                <Link
                  href="https://www.linkedin.com/in/favour-dumkwu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  <FaLinkedin size="1.5em" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center text-sm mt-6 border-t border-gray-700 pt-4 text-warm">
          &copy; {new Date().getFullYear()} Favourite. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
