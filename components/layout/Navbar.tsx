'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import { ChefHat, Menu, Sparkles } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import  ThemeToggle  from './ThemeToggle';
import { useState } from 'react';

export default function Navbar() {
  const { isSignedIn } = useUser();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    ...(isSignedIn ? [
      { href: '/dashboard', label: 'Dashboard' },
      { href: '/my-recipes', label: 'My Recipes' },
      { href: '/ai-chef', label: 'AI Chef', icon: Sparkles },
    ] : []),
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <ChefHat className="h-6 w-6" />
          <span className="text-xl font-bold">AI Recipe</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center space-x-1 text-sm font-medium transition-colors hover:text-primary ${
                pathname === link.href
                  ? 'text-foreground'
                  : 'text-foreground/60'
              }`}
            >
              {link.icon && <link.icon className="h-4 w-4" />}
              <span>{link.label}</span>
            </Link>
          ))}
        </div>

        {/* Right side - Auth & Theme */}
        <div className="flex items-center space-x-4">
          <ThemeToggle />
          
          {!isSignedIn ? (
            <div className="hidden md:flex items-center space-x-2">
              <SignInButton mode="modal">
                <Button variant="ghost" size="sm">Sign In</Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button size="sm">Sign Up</Button>
              </SignUpButton>
            </div>
          ) : (
            <UserButton afterSignOutUrl="/" />
          )}

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col space-y-4 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-2 text-lg font-medium transition-colors hover:text-primary ${
                      pathname === link.href
                        ? 'text-foreground'
                        : 'text-foreground/60'
                    }`}
                  >
                    {link.icon && <link.icon className="h-5 w-5" />}
                    <span>{link.label}</span>
                  </Link>
                ))}
                {!isSignedIn && (
                  <div className="flex flex-col space-y-2 pt-4 border-t">
                    <SignInButton mode="modal">
                      <Button variant="outline" className="w-full">Sign In</Button>
                    </SignInButton>
                    <SignUpButton mode="modal">
                      <Button className="w-full">Sign Up</Button>
                    </SignUpButton>
                  </div>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}