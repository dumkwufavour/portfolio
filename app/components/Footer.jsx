import Link from "next/link";
import React from "react";
import { NavLinks } from "@/app/utils/index";

const Footer = () => {
  return (
    // i removed fixed from the tailwind class
    <footer className="bg-gray-800 text-warm lg:py-6 border-t-4 rounded-lg animate-border bottom-0 left-0 w-full z-50 bg-primary">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <h1 className="text-xl md:text-2xl font-bold text-warm animate-text">
              Favour Isioma Dumkwu (Favourite)
            </h1>
          </div>
          <ul className="flex flex-wrap justify-center items-center space-x-2 md:space-x-4 mb-4 md:mb-0 text-warm font-bold">
            {NavLinks.map((item, index) => (
              <li
                key={index}
                className="text-warm px-2 hover:bg-warm hover:text-primary transition duration-300 ease-in-out rounded-md animate-text"
              >
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
          <div className="text-center md:text-right text-warm">
            <p className="text-sm">
              <span className="animate-text">&copy; 2024 Favourite Tech. All rights reserved.</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
