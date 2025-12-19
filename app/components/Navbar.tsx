"use client";

import { useAuth } from "@/context/auth";
import { useRouter } from "next/navigation";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import logo  from "@/assets/logo.png"
import demo from "@/assets/demo.jpg"
import Image from "next/image";
import { useEffect, useState } from "react";
const Navbar = () => {
  const { logout } = useAuth();
  const handlelogout = () => {
    logout();
  };
  const router = useRouter();
   const [isUser, setIsUser] = useState<boolean>(false);

  useEffect(() => {
    const role = localStorage.getItem("userrole");
    setIsUser(role === "user");
  }, []);

  
  return (
    <nav className="h-24 bg-sky-300 flex items-center">
      <div className="max-w-7xl mx-auto w-full px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          
           <Image
  src={logo}
  alt="logo"
 className="w-16 h-16 object-contain"
/>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-lg font-medium">
          <li>
            <button
              className="text-black hover:text-gray-700 transition"
              onClick={() => router.push("/home")}
            >
              Home
            </button>
          </li>

          <li>
            <a href="#" className="text-white hover:text-gray-100 transition">
              Contact
            </a>
          </li>
          {isUser && (
            <li>
              <button
              
                onClick={() => router.push("/productcart")}
                className="relative p-2 rounded-full hover:bg-sky-400 transition"
                title="Cart"
              >
                <ShoppingCartIcon className="h-7 w-7 text-white" />

              
              </button>
            </li>
          )}
          <li>
            <Image
              src={demo}
              alt="profile"
              className="w-12 h-12 rounded-full object-cover border-2 border-white"
            />
          </li>

          <li>
            <button
              className="rounded-lg border border-red-500 px-4 py-2 text-red-500 hover:bg-red-500 hover:text-white transition"
              onClick={() => handlelogout()}
            >
              Logout
            </button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-black">☰</button>
      </div>
    </nav>
  );
};

export default Navbar;
