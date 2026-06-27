"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg shadow-md">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#12211D]">
              Dr Memoona Farooq
            </h1>

            <p className="text-xs tracking-[3px] text-[#1A6B5A]">
              PHYSIOTHERAPIST
            </p>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">

            <a
              href="#home"
              className="hover:text-[#1A6B5A] transition"
            >
              Home
            </a>

            <a
              href="#about"
              className="hover:text-[#1A6B5A] transition"
            >
              About
            </a>

            <a
              href="#services"
              className="hover:text-[#1A6B5A] transition"
            >
              Services
            </a>

            <a
              href="#reviews"
              className="hover:text-[#1A6B5A] transition"
            >
              Reviews
            </a>

            <a
              href="#gallery"
              className="hover:text-[#1A6B5A] transition"
            >
              Gallery
            </a>

            <a
              href="#contact"
              className="hover:text-[#1A6B5A] transition"
            >
              Contact
            </a>

          </nav>

          {/* Desktop Button */}
          <a
            href="#contact"
            className="
              hidden
              md:block
              bg-[#F4A124]
              px-6
              py-3
              rounded-xl
              font-semibold
              hover:scale-105
              transition
            "
          >
            Book Appointment
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>

        </div>

        {/* Mobile Menu */}
        {open && (
          <div
            className="
              md:hidden
              bg-white
              rounded-2xl
              shadow-lg
              p-6
              mb-4
            "
          >
            <div className="flex flex-col gap-4">

              <a href="#home">Home</a>

              <a href="#about">About</a>

              <a href="#services">Services</a>

              <a href="#reviews">Reviews</a>

              <a href="#gallery">Gallery</a>

              <a href="#contact">Contact</a>

              <a
                href="#contact"
                className="
                  bg-[#F4A124]
                  p-3
                  rounded-lg
                  text-center
                  font-bold
                "
              >
                Book Appointment
              </a>

            </div>
          </div>
        )}

      </div>
    </header>
  );
}