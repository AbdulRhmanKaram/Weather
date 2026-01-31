"use client";
import Link from "next/link";
import React from "react";
import { BsListUl } from "react-icons/bs";

export default function Header() {
  const [open, setOpen] = React.useState(false);

  return (
    // Header
    <div className="bg-gray-900 font-mono font-bold items-center">
      <div className="container mx-auto flex justify-between">
        <div className="header p-4">
          <h1
            className="text-[15px]
          lg:text-2xl sm:text-[17px] md:text-2xl"
          >
            Weather
          </h1>
        </div>
        {/* menu */}
        <div className=" sm:flex hidden items-center  gap-4 text-[14px] sm:text-[17px]  ">
          <span>
            <Link href="/">Home</Link>
          </span>
          <span>
            <Link href="/about">About</Link>
          </span>
          <span>
            <Link href="/contact">Contact</Link>
          </span>
          <span>
            <Link href="/help">Help</Link>
          </span>
        </div>
        {/* icon List Menu */}
        <div
          className={
            !open
              ? `sm:hidden flex items-center gap-4 text-[14px] sm:text-[17px] md:text-2xl p-4`
              : `hidden`
          }
        >
          <BsListUl className="cursor-pointer" onClick={() => setOpen(!open)} />
        </div>
        <div
          className={
            open
              ? `sm:hidden flex items-center gap-4 text-[14px] sm:text-[17px] md:text-2xl p-4 `
              : `hidden`
          }
        >
          <span className="cursor-pointer" onClick={() => setOpen(!open)}>
            X
          </span>
        </div>
        {open ? (
          <div className="absolute top-10 right-10 flex flex-col items-center text-[12px] bg-gray-800 rounded-2xl">
            <span className="hover:bg-sky-600 w-full px-6 py-2 duration-100">
              <Link href="/">Home</Link>
            </span>
            <span className="hover:bg-sky-600 w-full px-6 py-2 duration-100">
              <Link href="/Locition">Locition</Link>
            </span>
            <span className="hover:bg-sky-600 w-full px-6 py-2 duration-100">
              <Link href="/about">About</Link>
            </span>
            <span className="hover:bg-sky-600 w-full px-6 py-2 duration-100">
              <Link href="/contact">Contact</Link>
            </span>
            <span className="hover:bg-sky-600 w-full px-6 py-2 duration-100">
              <Link href="/help">Help</Link>
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
