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
    <nav className="bg-primary sticky top-3 z-50 py-2 backdrop-blur-lg border-b border-warmOrange rounded-full mx-12">
      <div className="container px-4 mx-auto relative text-sm">
        <div className="flex justify-between items-center">
          <div className="flex items-center flex-shrink-0">
            {/* image will be here */}

            <span >
              <Link href={"/"} onClick={closeNavbar} className="flex hover:cursor-pointer text-xl tracking-tight font-bold border border-warmDark rounded-md px-2 hover:border-warm bg-primary text-warm pb-1 hover:bg-warm hover:text-primary transition duration-700 ease-in-out">Favourite</Link></span>
          </div>
          <ul className="hidden lg:flex ml-14 space-x-12 font-bold">
            {NavLinks.map((item, index) => (
              <li key={index} >
                <Link href={item.href} onClick={closeNavbar} className="flex hover:cursor-pointer text-warm px-2 border border-warmDark border-3 hover:bg-warm hover:text-primary transition duration-700 ease-in-out rounded-md hover:rounded-md hover:px-2">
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
              className="bg-primary text-warm py-2 px-3 rounded-md"
            >
              Create An Account
            </Link>
          </div> */}
          <div className="lg:hidden md:flex flex-col justify-end">
            <button onClick={toggleNavbar} className="text-warm">
              {mobileDrawerOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {mobileDrawerOpen && (
          <div className="fixed right-0 z-20 bg-gradient-to-t from-warmDark via-warmOrange to-warmDark w-full p-12 flex flex-col justify-center items-center rounded-md lg:hidden">
            <ul>
              {NavLinks.map((item, index) => (
                <li key={index} className="py-4 px-2 font-bold text-warm  hover:bg-warm hover:text-primary transition duration-700 ease-in-out rounded-md hover:rounded-md hover:px-2">
                  <Link href={item.href} onClick={closeNavbar}>{item.label}</Link>
                </li>
              ))}
            </ul>
            {/* <div className="flex space-x-6 font-bold">
              <Link
                href={"#"}
                className="py-2 px-3 text-warm border rounded-md"
              >
                SignIn
              </Link>
              <Link
                href={"#"}
                className="py-2 px-3 bg-primary text-warm border rounded-md"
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
