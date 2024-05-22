"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { NavLinks } from "@/app/utils/index";

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const toggleNavbar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  const closeNavbar = () => {
    setMobileDrawerOpen(false);
  };

  return (
    <nav className="bg-secondary sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80">
      <div className="container px-4 mx-auto relative text-sm">
        <div className="flex justify-between items-center">
          <div className="flex items-center flex-shrink-0">
            {/* image will be here */}

            <span className="text-xl tracking-tight font-bold border rounded-md px-2 bg-primary text-secondary pb-1 hover:bg-secondary hover:text-primary hover:delay-300">
              <Link href={"/"}>Favourite</Link></span>
          </div>
          <ul className="hidden lg:flex ml-14 space-x-12 font-bold">
            {NavLinks.map((item, index) => (
              <li key={index}>
                <Link href={item.href} onClick={closeNavbar}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          {/* <div className="hidden lg:flex justify-center space-x-12 items-center">
            <Link href={"#"} className="py-2 px-3 border rounded-md">
              SignIn
            </Link>
            <Link
              href={"#"}
              className="bg-primary text-secondary py-2 px-3 rounded-md"
            >
              Create An Account
            </Link>
          </div> */}
          <div className="lg:hidden md:flex flex-col justify-end">
            <button onClick={toggleNavbar}>
              {mobileDrawerOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {mobileDrawerOpen && (
          <div className="fixed right-0 z-20 bg-primary w-full p-12 flex flex-col justify-center items-center lg:hidden">
            <ul>
              {NavLinks.map((item, index) => (
                <li key={index} className="py-4 text-secondary">
                  <Link href={item.href} onClick={closeNavbar}>{item.label}</Link>
                </li>
              ))}
            </ul>
            {/* <div className="flex space-x-6 font-bold">
              <Link
                href={"#"}
                className="py-2 px-3 text-secondary border rounded-md"
              >
                SignIn
              </Link>
              <Link
                href={"#"}
                className="py-2 px-3 bg-primary text-secondary border rounded-md"
              >
                Create An Account
              </Link>
            </div> */}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
