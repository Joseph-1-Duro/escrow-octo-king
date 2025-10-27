"use client"

import { useState } from "react";
import Logo from "../shared/Logo";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMenuActive, setIsMenuActive] = useState(false)
  return (
    <nav className="navbar flex flex-jc-sb flex-aic">
        <Logo />

        <ul className="navbar__links flex">
          <li>Home</li>
          <li>Features</li>
          <li>About Us</li>
          <li>Contact Us</li>
        </ul>

        <button className="menu-btn" aria-label="Toggle menu"
        onClick={() => setIsMenuActive(!isMenuActive)}>
          {
            isMenuActive ? 
            <X />
            :
            <Menu />
          }
        </button>
    </nav>
  )
}