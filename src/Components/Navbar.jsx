"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { Bars, Xmark } from "@gravity-ui/icons";
import { signOut, useSession } from "@/lib/auth-client";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { data: session, isPending } = useSession();
  const user = session?.user;
  // console.log(user);

  const handleSignOut = async () => {
    await signOut();
  };

  const navLinks = [
    { name: "Browse Jobs", href: "/dashboard/recruiter/jobs" },
    { name: "Company", href: "/dashboard/recruiter/company" },
    { name: "Pricing", href: "/pricing" },
  ];

  return (
    <nav className="w-full border-b border-white/10 bg-[#0B0B0F]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Left */}
          <Link href="/" className="flex items-center gap-1">
            <span className="text-2xl font-extrabold text-blue-600">hire</span>
            <span className="text-2xl font-extrabold text-orange-500">
              Loop
            </span>
          </Link>

          {/* Desktop Navigation - Right */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition"
              >
                {link.name}
              </Link>
            ))}

            {/* Vertical Divider */}
            <div className="h-6 w-px bg-gray-200" />

            {!isPending &&
              (user ? (
                <>
                  <span className="text-sm font-medium text-gray-600">
                    Hi, {user.name}
                  </span>

                  <Button onPress={handleSignOut} variant="ghost">
                    SignOut
                  </Button>
                </>
              ) : (
                <Link
                  href="/auth/signin"
                  className="text-sm font-medium text-gray-600 hover:text-blue-600"
                >
                  Sign In
                </Link>
              ))}

            <Button
              as={Link}
              href="/auth/signup"
              className="bg-indigo-600 text-white font-semibold rounded-xl px-6"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-700"
            aria-label="Toggle navigation"
          >
            {isOpen ? (
              <Xmark className="w-6 h-6" />
            ) : (
              <Bars className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-100 py-5">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-medium text-gray-600"
                >
                  {link.name}
                </Link>
              ))}

              <hr className="border-gray-200" />

              {!isPending &&
                (user ? (
                  <>
                    <span className="text-sm font-medium text-gray-600">
                      Hi, {user.name}
                    </span>

                    <Button onPress={handleSignOut} variant="ghost">
                      SignOut
                    </Button>
                  </>
                ) : (
                  <Link
                    href="/auth/signin"
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-medium text-gray-600 hover:text-blue-600"
                  >
                    Sign In
                  </Link>
                ))}

              <Button
                as={Link}
                href="/signup"
                onPress={() => setIsOpen(false)}
                className="w-full bg-indigo-600 text-white font-semibold rounded-xl"
              >
                Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
