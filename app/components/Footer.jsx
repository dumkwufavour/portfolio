import Link from "next/link";
import React from "react";
import { NavLinks } from "@/app/utils/index";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h1 className="text-2xl font-bold text-warm">
              Favour Isioma Dumkwu (Favourite)
            </h1>
          </div>
          <div className="flex space-x-4 text-warm justify-center items-center font-bold">
            {NavLinks.map((item, index) => (
              <li
                key={index}
                className="text-warm px-2  hover:bg-warm hover:text-primary transition duration-700 ease-in-out rounded-md hover:rounded-md hover:px-2"
              >
                <Link href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </div>
          <div className="mt-4 md:mt-0 text-warm">
            <p className="text-sm">
              &copy; 2024 Favourite Tech. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
