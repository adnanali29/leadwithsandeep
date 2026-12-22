"use client";

/* eslint-disable @next/next/no-img-element */
import React from "react";
import { NAV_ITEMS, PageId } from "./Navbar";

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-brand-900 text-brand-100 pt-16 pb-10">
      <div className="wrap">
        <div className="flex flex-col md:flex-row justify-between gap-10 pb-10 border-b border-brand-700">
          <div>
            <img
              src="/logo-light.png"
              width={960}
              height={161}
              alt="leadwithsandeep, leadership that builds trust"
              loading="lazy"
              className="w-[260px] sm:w-[340px] h-auto"
            />
            <p className="mt-6 text-base max-w-sm leading-relaxed">
              Helping founders see what their team sees—so they can build trust
              and ownership.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 text-base">
            {NAV_ITEMS.map(({ page, label }) => (
              <li key={page}>
                <button
                  type="button"
                  onClick={() => onNavigate(page)}
                  className="py-2 hover:text-white hover:underline"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <p className="pt-8 text-sm text-brand-200">
          &copy; {new Date().getFullYear()} leadwithsandeep. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
