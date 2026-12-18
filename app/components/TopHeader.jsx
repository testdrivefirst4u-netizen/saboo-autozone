"use client";

import React from "react";
import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const TopHeader = () => {
  return (
    <div className="bg-[#9E2A31] text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
        {/* Left - Book a Service Button */}
        <Link
          href="/book-a-service"
          className="text-sm bg-white text-[#6E1D22] hover:bg-gray-100 px-4 py-1 rounded-3xl border border-white transition"
        >
          Book a Service
        </Link>

        {/* Right - Social Icons */}
        <div className="flex items-center space-x-4">
          <Link
            href="https://www.facebook.com/saboo.autozone"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Saboo AutoZone on Facebook"
            className="hover:text-gray-300 transition"
          >
            <FaFacebookF />
          </Link>
          <Link
            href="https://x.com/sabooautozone1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Saboo AutoZone on X"
            className="hover:text-gray-300 transition"
          >
            <FaTwitter />
          </Link>
          <Link
            href="https://www.instagram.com/saboo_autozone/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Saboo AutoZone on Instagram"
            className="hover:text-gray-300 transition"
          >
            <FaInstagram />
          </Link>
          <Link
            href="https://www.linkedin.com/company/sabooautozone"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Saboo AutoZone on LinkedIn"
            className="hover:text-gray-300 transition"
          >
            <FaLinkedinIn />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
