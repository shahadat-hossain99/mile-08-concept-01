"use client";
import { authClient, useSession } from "@/lib/auth-client";
import { Button, Link } from "@heroui/react";
import React, { useState } from "react";
import { ToastContainer } from "react-toastify";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { data, isPending } = useSession();
  if (isPending) {
    return <span>Loading.....</span>;
  }
  console.log("session data in navbar:", data);
  const user = data?.user;

  const handleLogOut = () => {
    authClient.signOut();
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
      <header className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Menu</span>
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
          <div className="flex items-center gap-3">
            <p className="font-bold">AI Hub</p>
          </div>
        </div>
        <ul className="hidden items-center gap-4 md:flex">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link
              href="/server-action"
              className="font-medium text-accent"
              aria-current="page"
            >
              Server-Action
            </Link>
          </li>
          <li>
            <Link href="/models">Models</Link>
          </li>
        </ul>
        {/* <div className="hidden items-center gap-4 md:flex">
          <Link href="/signin">
            {" "}
            <Button> Login</Button>
          </Link>
          <Link href="/signup">
            <Button>Sign Up</Button>
          </Link>
        </div> */}
        {user ? (
          <div className="hidden items-center gap-4 md:flex">
            <p>Welcome, {user.name} ! </p>
            <Link href="/">
              {" "}
              <Button onClick={() => handleLogOut()} variant="danger">
                {" "}
                LogOut
              </Button>
            </Link>
          </div>
        ) : (
          <div className="hidden items-center gap-4 md:flex">
            <Link href="/signin">
              {" "}
              <Button> Login</Button>
            </Link>
            <Link href="/signup">
              <Button>Sign Up</Button>
            </Link>
          </div>
        )}
      </header>
      {isMenuOpen && (
        <div className="border-t border-separator md:hidden">
          <ul className="flex flex-col gap-2 p-4">
            <li>
              <Link href="/" className="block py-2">
                Home
              </Link>
            </li>
            <li>
              <Link href="#" className="block py-2">
                Dashboard
              </Link>
            </li>
            <li>
              <Link href="/models" className="block py-2">
                Models
              </Link>
            </li>
            <li className="mt-4 flex flex-col gap-2 border-t border-separator pt-4">
              <Link href="/signin" className="block py-2">
                <Button> Login</Button>
              </Link>
              <Link href="/signup" className="w-full">
                <Button>Sign Up</Button>
              </Link>
            </li>
          </ul>
        </div>
      )}
      <ToastContainer />
    </nav>
  );
};

export default Navbar;
