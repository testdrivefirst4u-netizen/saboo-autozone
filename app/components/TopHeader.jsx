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
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition"
          >
            <FaFacebookF />
          </Link>
          <Link
            href="https://x.com/sabooautozone1"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition"
          >
            <FaTwitter />
          </Link>
          <Link
            href="https://www.instagram.com/saboo_autozone/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition"
          >
            <FaInstagram />
          </Link>
          <Link
            href="https://www.linkedin.com/authwall?trk=bf&trkInfo=AQHafljg_svGhQAAAZkOo8lYoRfR3J6uX22flrFxnm6Hwq6-RI5Rpf_ECiDfb36jz7uky_uFt1EUTXSrJzEaCCXFU05xBzXWjqq_QVP2Hn2wCimRFF-989Uw9T8fXT1HE7QOFTc=&original_referer=&sessionRedirect=https%3A%2F%2Fwww.linkedin.com%2Fcompany%2Fsabooautozone"
            target="_blank"
            rel="noopener noreferrer"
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
