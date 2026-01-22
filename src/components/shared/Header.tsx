"use client";

import { ChevronRight, LogOut, Search, User, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type React from "react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { images } from "@/assets/images";
import axiosInstance from "@/config/axios";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import ScribbleText from "../ui/ScribbleText";

const Header = ({ isStatic = false }: { isStatic?: boolean }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [showTravelTips, setShowTravelTips] = useState(false);
  const [_copiedEmail, setCopiedEmail] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showHeader, setShowHeader] = useState(true);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const pathname = usePathname();
  const _router = useRouter();
  const { user, logout } = useAuth();
  //Disable devtools in all pages
  const blockCtx = (e: MouseEvent) => e.preventDefault();

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_RUNNING_ENV !== "dev") {
      document.addEventListener("contextmenu", blockCtx);
      //also block the shortcut ctrl + shift + c
      const blockDevtoolsShortCut = (e: React.KeyboardEvent) => {
        if (
          e.ctrlKey &&
          e.shiftKey &&
          (e.key === "C" || e.key === "J" || e.key === "I")
        ) {
          e.preventDefault();
        }
      };
      document.addEventListener("keydown", blockDevtoolsShortCut as any);
      return () => {
        document.removeEventListener("contextmenu", blockCtx);
        document.removeEventListener("keydown", blockDevtoolsShortCut as any);
      };
    }
  }, []);

  // Add inline styles instead of injecting them with useEffect
  const navStyles = `
  /* Header animations */
  .header-animate-in {
    animation: slideDown 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    position: relative;
  }

  .header-fixed {
    position: ${isStatic ? "sticky" : "fixed"};
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    z-index: 50;
    animation: slideInFixed 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    transform: translateY(0);
    transition: transform 0.3s ease-in-out;
  }
  
  .header-hidden {
    transform: translateY(-100%);
  }

  @keyframes slideDown {
    0% {
      transform: translateY(-100%);
      opacity: 0;
    }
    100% {
      transform: translateY(0);
      opacity: 1;
    }
  }

  @keyframes slideInFixed {
    0% {
      transform: translateY(-100%);
      opacity: 0;
    }
    100% {
      transform: translateY(0);
      opacity: 1;
    }
  }

  /* Navigation SVG animations */
  .nav-svg {
    opacity: 0;
    visibility: hidden;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: calc(100% + 8px);
    height: 24px;
    pointer-events: none !important;
    transition: opacity 0.3s ease, visibility 0.3s ease;
    z-index: -1;
  }

  .is-mounted .group:hover .nav-svg {
    opacity: 1;
    visibility: visible;
  }

  .nav-path {
    fill: none;
    stroke: var(--color-primary, #f97316);
    stroke-width: 1.5;
    stroke-dasharray: 1000;
    stroke-dashoffset: 1000;
  }

  .nav-text {
    position: relative;
    z-index: 2;
    transition: transform 0.3s ease;
    display: inline-block;
  }
  
  /* Ensure dropdown menu is clickable */
  .dropdown-container:hover .nav-svg {
    pointer-events: none;
  }

  .group {
    position: relative;
    display: inline-block;
  }

  .is-mounted .group:hover .nav-path {
    animation: drawPath 0.8s ease forwards;
  }

  @keyframes drawPath {
    0% {
      stroke-dashoffset: 1000;
    }
    60% {
      stroke-dashoffset: 400;
    }
    100% {
      stroke-dashoffset: 0;
    }
  }

  /* Arrow animations */
  .arrow-icon {
    transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .arrow-right {
    transform: rotate(0deg);
  }
  
  .arrow-left {
    transform: rotate(180deg);
  }
  
  /* Smooth transition for direction changes */
  .direction-change {
    transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  /* Dropdown arrow animation */
  .dropdown-arrow {
    display: inline-block;
    margin-left: 4px;
    transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .group:hover .dropdown-arrow {
    transform: rotate(180deg);
  }

  /* Additional smooth transitions */
  .header-content {
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .nav-item {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  /* Shadow transition */
  .header-shadow {
    transition: box-shadow 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }

  /* Search animations */
  .search-underline {
    transform-origin: left;
    animation: expandLine 1s ease-out forwards;
  }

  @keyframes expandLine {
    from {
      transform: scaleX(0);
    }
    to {
      transform: scaleX(1);
    }
  }

  .search-icon-rise {
    animation: riseIcon 0.7s ease-out 0.8s forwards;
  }

  @keyframes riseIcon {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  /* Mobile menu styles - FLOATING OVERLAY */
  .mobile-menu {
    position: absolute;
    top: 90%;
    left: 0;
    right: 0;
    background-color: white;
    z-index: 999;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .mobile-menu.open {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }
  
  /* Mobile dropdown styles */
  .mobile-dropdown {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.4s cubic-bezier(0.33, 1, 0.68, 1);
    background-color: #f9f9f9;
  }
  
  .mobile-dropdown.open {
    max-height: 200px;
    transition: max-height 0.4s cubic-bezier(0.33, 1, 0.68, 1);
  }
  
  /* Hamburger to X animation */
  .hamburger-icon {
    position: relative;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #010A2E;
  }
  
  .hamburger-icon span {
    position: absolute;
    width: 100%;
    height: 1px;
    background-color: #010A2E;
    border-radius: 5px;
    transition: all 0.3s ease;
    left: 0;
  }
  
  .hamburger-icon span:nth-child(1) {
    top: 8px;
  }
  
  .hamburger-icon span:nth-child(2) {
    top: 50%;
    transform: translateY(-50%);
  }
  
  .hamburger-icon span:nth-child(3) {
    bottom: 8px;
  }
  
  .hamburger-icon.active span:nth-child(1) {
    top: 50%;
    transform: translateY(-50%) rotate(45deg);
  }
  
  .hamburger-icon.active span:nth-child(2) {
    opacity: 0;
  }
  
  .hamburger-icon.active span:nth-child(3) {
    bottom: 50%;
    transform: translateY(50%) rotate(-45deg);
  }
`;

  // Set isMounted to true after component mounts to prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true);
    // Short delay before showing the header to ensure smooth animation
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Add scroll event listener to make header fixed on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Set header to fixed position after scrolling down 100px
      if (currentScrollY > 100) {
        setIsScrolled(true);

        // Show header when scrolling up, hide when scrolling down
        if (currentScrollY < lastScrollY) {
          setShowHeader(true);
        } else {
          setShowHeader(false);
        }
      } else {
        setIsScrolled(false);
        setShowHeader(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [pathname]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (isSearchOpen) setIsSearchOpen(false);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (isMobileMenuOpen) setIsMobileMenuOpen(false);
    if (showTravelTips) setShowTravelTips(false);
    if (!isSearchOpen) {
      setSearchQuery("");
      setSearchResults([]);
      // Focus the input after the overlay opens
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  };

  const toggleTravelTips = () => {
    setShowTravelTips(!showTravelTips);
    if (isMobileMenuOpen) setIsMobileMenuOpen(false);
    if (isSearchOpen) setIsSearchOpen(false);
  };

  const _copyEmail = () => {
    const email = "travel@travelum.com";
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setSearchLoading(true);
    try {
      const response = await axiosInstance.get(
        `/public/blogs/search?q=${encodeURIComponent(query)}`
      );
      if (response.data.success) {
        setSearchResults(response.data.data || []);
      } else {
        setSearchResults([]);
      }
    } catch (error) {
      console.error("Search error:", error);
      toast.error("Failed to search blogs");
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      handleSearch(searchQuery);
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchQuery]);

  const isActive = (path: string) => {
    return pathname === path;
  };

  // Add this function to handle arrow direction changes with animation
  const handleArrowHover = (e: React.MouseEvent<HTMLElement>) => {
    const arrow = e.currentTarget.querySelector(".arrow-icon");
    if (arrow) {
      arrow.classList.remove("arrow-right");
      arrow.classList.add("arrow-left");
    }
  };

  const handleArrowLeave = (e: React.MouseEvent<HTMLElement>) => {
    const arrow = e.currentTarget.querySelector(".arrow-icon");
    if (arrow) {
      arrow.classList.remove("arrow-left");
      arrow.classList.add("arrow-right");
    }
  };

  return (
    <>
      {/* Add inline styles */}
      <style>{navStyles}</style>
      {/* Top Bar - Only show when not scrolled */}
      {!(isScrolled || isStatic) && (
        <div className="mx-auto box1 w-full">
          <div
            className={`w-full bg-white py-1 hidden lg:block relative z-50 border-b border-gray-200 transition-all duration-500 ${
              isVisible && !isStatic
                ? "header-animate-in"
                : "opacity-0 -translate-y-full"
            } `}
          >
            <div className="flex justify-between items-center px-2 py-1 w-full">
              <div className="flex space-x-6">
                <Link
                  className="text-xs lg:text-[14px] hover:text-[#D6986A] text-heading"
                  href="/about"
                >
                  About
                </Link>
                <Link
                  className="text-xs lg:text-[14px] hover:text-[#D6986A] text-heading"
                  href="/contact"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Main Header */}
      <header
        className={`w-full bg-white transition-all duration-500 ${
          isScrolled
            ? `fixed top-0 left-0 right-0 z-50 shadow-md ${
                showHeader ? "" : "header-hidden"
              }`
            : "relative"
        }${isVisible ? "" : "opacity-0 -translate-y-full"} ${
          isMounted ? "is-mounted" : ""
        }`}
        ref={headerRef}
      >
        <div className="mx-auto box1">
          <div className="  lg:border-b py-0.5  border-gray-200 pl-2">
            <div className="flex items-center justify-between">
              {/* Logo (left aligned) */}
              <div className="flex-shrink-0">
                <Link className="block" href="/">
                  <Image
                    alt="Travelum Logo"
                    className="h-16 md:h-20 w-auto"
                    height={64}
                    src={images.logo}
                    width={64}
                  />
                </Link>
              </div>

              {/* Right side with navigation and actions */}
              <div className="flex items-center space-x-8">
                {/* Main Navigation */}
                <nav className="hidden lg:flex items-center space-x-4">
                  <div className="relative group">
                    <Link
                      className={`text-sm uppercase tracking-widest font-medium transition-all duration-300 px-1.5 py-1 block text-heading ${
                        isActive("/") ? "active" : ""
                      }`}
                      href="/"
                    >
                      <ScribbleText className="p-2">
                        <span className="nav-text">HOME</span>
                      </ScribbleText>
                    </Link>
                  </div>

                  <div className="relative group dropdown-container">
                    <Link
                      className={`text-sm uppercase tracking-widest font-medium transition-all duration-300 px-1.5 py-1 block text-heading ${
                        isActive("#") ? "text-gray-600" : ""
                      }`}
                      href="#"
                    >
                      <ScribbleText className="p-2">
                        <span className="nav-text">PAGES</span>
                      </ScribbleText>
                    </Link>

                    {/* Dropdown Menu */}
                    <div className="absolute left-0 top-full mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                      <div className="bg-white rounded shadow-[0_2px_6px_rgba(0,0,0,0.25)] py-2 min-w-[200px] relative z-50">
                        <Link
                          className="block px-6 py-2 text-sm hover:bg-gray-50 group/link relative z-50"
                          href="/about"
                          onMouseEnter={handleArrowHover}
                          onMouseLeave={handleArrowLeave}
                        >
                          <span className="relative inline-block z-50">
                            <span className="flex items-center justify-between w-full text-heading">
                              About Us
                            </span>
                            <span className="absolute left-0 bottom-0 w-full h-[1px] bg-[#D6986A] transform origin-left scale-x-0 transition-transform duration-300 group-hover/link:scale-x-100"></span>
                          </span>
                        </Link>

                        <Link
                          className="block px-6 py-2 text-sm hover:bg-gray-50 group/link relative z-50"
                          href="/contact"
                          onMouseEnter={handleArrowHover}
                          onMouseLeave={handleArrowLeave}
                        >
                          <span className="relative inline-block z-50">
                            <span className="flex items-center justify-between w-full text-heading">
                              Contact Us
                            </span>
                            <span className="absolute left-0 bottom-0 w-full h-[1px] bg-[#D6986A] transform origin-left scale-x-0 transition-transform duration-300 group-hover/link:scale-x-100"></span>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="relative group">
                    <Link
                      className={`text-sm uppercase tracking-widest font-medium transition-all duration-300 px-1.5 py-1 block text-heading ${
                        isActive("/magazine") ? "text-gray-600" : ""
                      }`}
                      href="/magazine"
                    >
                      <ScribbleText className="p-3">
                        <span className="nav-text">MAGAZINES</span>
                      </ScribbleText>
                    </Link>
                  </div>
                </nav>

                {/* Right Actions */}
                <div className="flex items-center space-x-6">
                  {/* Auth buttons or profile - visible on desktop */}
                  <div className="hidden lg:block">
                    <AuthButtons />
                  </div>

                  {/* Search Icon */}
                  <button
                    onClick={toggleSearch}
                    className="p-2 hover:bg-gray-100 rounded-full text-heading transition-colors"
                    aria-label="Search"
                  >
                    <Search className="w-6 h-6 text-heading stroke-[1.5]" />{" "}
                  </button>

                  {/* Travel Tips Menu Button - Desktop only */}
                  <button
                    onClick={toggleTravelTips}
                    className="hidden lg:flex p-2 rounded-full transition-colors flex-col items-center justify-center"
                    aria-label="Travel Tips"
                  >
                    <div className="w-10 h-[1.5px] bg-[#010A2E] mb-2"></div>
                    <div className="w-10 h-[1.5px] bg-[#010A2E]"></div>{" "}
                  </button>

                  {/* Mobile Menu Button - only visible on mobile */}
                  <div className="lg:hidden">
                    <button
                      aria-label="Toggle Menu"
                      className="relative group p-2"
                      onClick={() => {
                        toggleMobileMenu();
                        setMobileDropdownOpen(false);
                      }}
                    >
                      <div
                        className={`hamburger-icon  ${
                          isMobileMenuOpen ? "active" : ""
                        }`}
                      >
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu - FLOATING OVERLAY */}
        <div className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
          <div className="box1 mx-auto pt-6 pb-10 shadow-md">
            <nav className="flex flex-col px-3">
              <ul className="space-y-1 uppercase">
                <li
                  style={{
                    opacity: isMobileMenuOpen ? 1 : 0,
                    transition: isMobileMenuOpen
                      ? "opacity 0.5s ease 0.1s"
                      : "opacity 0.5s ease",
                  }}
                >
                  <Link
                    className={`block py-2 text-sm font-medium text-heading ${
                      isActive("/") ? "text-[#D6986A]" : ""
                    }`}
                    href="/"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Home
                  </Link>
                </li>

                <li
                  style={{
                    opacity: isMobileMenuOpen ? 1 : 0,
                    transition: isMobileMenuOpen
                      ? "opacity 0.5s ease 0.2s"
                      : "opacity 0.5s ease",
                  }}
                >
                  <button
                    className={`py-2 text-sm uppercase flex w-full justify-between items-center font-medium text-heading`}
                    onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                  >
                    <p>Pages</p>
                    <ChevronRight
                      className={`w-4 h-4 transition-transform ${
                        mobileDropdownOpen ? "rotate-90" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`mobile-dropdown ${
                      mobileDropdownOpen ? "open" : ""
                    }`}
                  >
                    <Link
                      className={`block py-1 px-8 text-sm bg-white text-heading ${
                        isActive("/about") ? "text-[#D6986A]" : ""
                      }`}
                      href="/about"
                      onClick={() => {
                        setMobileDropdownOpen(false);
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      About Us
                    </Link>
                    <Link
                      className={`block py-1 px-8 text-sm text-heading bg-white  ${
                        isActive("/contact") ? "text-[#D6986A]" : ""
                      }`}
                      href="/contact"
                      onClick={() => {
                        setMobileDropdownOpen(false);
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      Contact Us
                    </Link>
                  </div>
                </li>
                <li
                  style={{
                    opacity: isMobileMenuOpen ? 1 : 0,
                    transition: isMobileMenuOpen
                      ? "opacity 0.5s ease 0.3s"
                      : "opacity 0.5s ease",
                  }}
                >
                  <Link
                    className={`block py-2 text-sm font-medium text-heading ${
                      isActive("/magazine") ? "text-[#D6986A]" : ""
                    }`}
                    href="/magazine"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Magazine
                  </Link>
                </li>

                {/* Mobile Auth Links */}
                {(() => {
                  // Check auth directly from localStorage
                  if (typeof window === "undefined") return true; // Default to showing login/signup during SSR
                  const token = localStorage.getItem("accessToken");
                  const userData = localStorage.getItem("user");
                  return !(token && userData && user);
                })() ? (
                  <>
                    <li
                      style={{
                        opacity: isMobileMenuOpen ? 1 : 0,
                        transition: isMobileMenuOpen
                          ? "opacity 0.5s ease 0.5s"
                          : "opacity 0.5s ease",
                      }}
                    >
                      <Link
                        className="block py-2 px-4 text-sm uppercase font-medium w-full text-left bg-gray-100/80 backdrop-blur-sm border border-gray-100 rounded-md active:bg-gray-100 transition-colors duration-200 text-heading"
                        href="/auth/login"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Sign in
                      </Link>
                    </li>
                    {/* <li
                      style={{
                        opacity: isMobileMenuOpen ? 1 : 0,
                        transition: isMobileMenuOpen
                          ? "opacity 0.5s ease 0.6s"
                          : "opacity 0.5s ease",
                      }}
                    >
                      <Link
                        href="/auth/signup"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block py-2 text-sm font-medium text-[#D6986A]"
                      >
                        Sign up
                      </Link>
                    </li> */}
                  </>
                ) : (
                  <>
                    <li
                      style={{
                        opacity: isMobileMenuOpen ? 1 : 0,
                        transition: isMobileMenuOpen
                          ? "opacity 0.5s ease 0.5s"
                          : "opacity 0.5s ease",
                      }}
                    >
                      <Link
                        className={`block py-2 text-sm font-medium text-heading ${
                          isActive("/profile") ? "text-[#D6986A]" : ""
                        }`}
                        href="/profile"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Profile
                      </Link>
                    </li>
                    <li
                      style={{
                        opacity: isMobileMenuOpen ? 1 : 0,
                        transition: isMobileMenuOpen
                          ? "opacity 0.5s ease 0.6s"
                          : "opacity 0.5s ease",
                      }}
                    >
                      <button
                        className="block py-2 px-4 text-sm uppercase font-medium w-full text-left bg-gray-100/80 backdrop-blur-sm border border-gray-100 rounded-md active:bg-gray-100 transition-colors duration-200 text-heading"
                        onClick={() => {
                          setShowLogoutConfirm(true);
                          setIsMobileMenuOpen(false);
                        }}
                      >
                        Sign out
                      </button>{" "}
                    </li>
                  </>
                )}
              </ul>
            </nav>
          </div>
        </div>
      </header>
      {/* Search Overlay */}
      <div
        className={`fixed inset-0 bg-white bg-opacity-95 z-[60] flex items-center justify-center transition-opacity duration-500 ${
          isSearchOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="w-full max-w-5xl mx-4">
          <div className="relative">
            <input
              ref={searchInputRef}
              type="text"
              placeholder="SEARCH BLOGS..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-0 pt-6 pb-3 text-2xl md:text-5xl font-semibold bg-transparent font-cormorant border-0 focus:outline-none placeholder-gray-600"
              autoFocus
            />
            <div className="absolute bottom-2 left-0 w-full h-0.5 bg-gray-100">
              <div
                className={`h-full bg-[#D6986A] transition-all duration-1000 ease-out ${
                  isSearchOpen ? "w-full" : "w-0"
                }`}
              />
            </div>
            <div
              className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-all duration-700 ease-out ${
                isSearchOpen
                  ? "translate-y-[-50%] opacity-100"
                  : "translate-y-[20px] opacity-0"
              }`}
              style={{ transitionDelay: isSearchOpen ? "800ms" : "0ms" }}
            >
              <Search className="w-5 h-5 md:w-8 md:h-8 text-[#D6986A]" />
            </div>
          </div>

          {/* Search Results */}
          {searchQuery && (
            <div className="mt-8 rounded  max-h-[70vh] overflow-y-auto ">
              {searchLoading ? (
                <div className="p-8 text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-2 border-[#D6986A] border-t-transparent mx-auto mb-4"></div>
                  <p className="text-gray-500 font-medium">
                    Searching blogs...
                  </p>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="space-y-4 space-x-3 px-3 md:px-6 py-4 bg-white">
                  {searchResults.map((blog: any) => (
                    <Link
                      key={blog._id}
                      href={`/blogs/${blog.slug}`}
                      className="group block p-5 rounded border border-gray-100 hover:border-[#D6986A] hover:shadow-lg transition-all duration-300 bg-white hover:bg-gray-50"
                      onClick={() => setIsSearchOpen(false)}
                    >
                      <div className="flex gap-5">
                        <div className="w-20 h-20 flex-shrink-0 rounded overflow-hidden bg-gray-200 relative">
                          <Image
                            src={
                              blog.thumbnail || blog.image || "/placeholder.svg"
                            }
                            alt={blog.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-cormorant font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#D6986A] transition-colors duration-300 text-xl leading-tight">
                            {blog.title}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                              {blog.author?.image ? (
                                <Image
                                  src={blog.author.image}
                                  alt={
                                    blog.author?.fullName ||
                                    blog.author?.name ||
                                    blog.authorName ||
                                    "Author"
                                  }
                                  width={20}
                                  height={20}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <User className="w-3 h-3 text-gray-600" />
                              )}
                            </div>{" "}
                            <span>
                              {blog.author?.fullName ||
                                blog.author?.name ||
                                blog.authorName ||
                                "Travelum Team"}
                            </span>
                          </div>
                        </div>
                        <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 self-center">
                          <svg
                            className="w-5 h-5 text-[#D6986A]"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center">
                  <p className="text-gray-500 font-medium mb-2">
                    No blogs found
                  </p>
                  <p className="text-sm text-gray-400">
                    Try searching with different keywords
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        <button
          onClick={toggleSearch}
          className="absolute top-8 right-8 text-gray-800 hover:text-[#D6986A] transition-colors duration-300 p-2 rounded-full hover:bg-gray-100"
          aria-label="Close Search"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Travel Tips Popup */}
      <div
        className={`fixed top-0 right-0 h-full w-[35vw] bg-[#FBFAF4] z-[70] transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          showTravelTips ? "translate-x-0" : "translate-x-full"
        } hidden lg:block`}
      >
        <div className="pb-6 pt-10 pr-10 pl-16 min-h-full flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <Link className="block" href="/">
              <Image
                alt="Travelum Logo"
                className="h-20 w-auto"
                height={64}
                src={images.logo}
                width={64}
              />
            </Link>
            <button
              onClick={() => setShowTravelTips(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-7 h-7 text-heading hover:text-[#D6986A]" />
            </button>
          </div>

          <div className="mt-3 flex-1 flex flex-col items-center justify-start text-center">
            <p className="font-cormorant text-3xl text-gray-700 mb-6 leading-relaxed">
              Looking for travel tips? Feel free to contact us.
            </p>
            <div className="mb-6">
              <Image
                src="/eli.png"
                alt="Travel Tips"
                width={300}
                height={420}
                className="w-full h-full object-cover"
              />
            </div>{" "}
            <div className="bg-white rounded-lg p-4 w-full">
              <div className="flex items-center justify-between">
                <span className="text-gray-800 font-mono text-sm">
                  travel@travelum.com
                </span>
                <a
                  href="mailto:travel@travelum.com"
                  className="ml-3 px-3 py-1.5 bg-[#D6986A] hover:bg-[#c48a60] text-white rounded transition-colors text-sm"
                  title="Send email"
                >
                  Contact <ChevronRight className="inline-block w-4 h-4 ml-1" />{" "}
                </a>
              </div>
            </div>{" "}
          </div>
        </div>
      </div>

      {/* Overlay for travel tips popup */}
      {showTravelTips && (
        <div
          className="fixed inset-0 bg-black bg-opacity-20 z-[65] hidden lg:block"
          onClick={() => setShowTravelTips(false)}
        />
      )}

      {/* Logout confirmation dialog for mobile */}
      <Dialog open={showLogoutConfirm} onOpenChange={setShowLogoutConfirm}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Sign out</DialogTitle>
            <DialogDescription>
              Are you sure you want to sign out of your account?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex justify-end gap-3">
            <Button
              className="rounded"
              variant="outline"
              onClick={() => setShowLogoutConfirm(false)}
            >
              Cancel
            </Button>
            <Button
              className="rounded"
              variant="destructive"
              onClick={() => {
                setShowLogoutConfirm(false);
                logout();
              }}
            >
              Sign out
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

// Auth Buttons Component
const AuthButtons = () => {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Add arrow hover functions
  const handleArrowHover = (e: React.MouseEvent<HTMLElement>) => {
    const arrow = e.currentTarget.querySelector(".arrow-icon");
    if (arrow) {
      arrow.classList.remove("arrow-right");
      arrow.classList.add("arrow-left");
    }
  };

  const handleArrowLeave = (e: React.MouseEvent<HTMLElement>) => {
    const arrow = e.currentTarget.querySelector(".arrow-icon");
    if (arrow) {
      arrow.classList.remove("arrow-left");
      arrow.classList.add("arrow-right");
    }
  };

  // Set mounted state after component mounts to prevent hydration mismatch
  useEffect(() => {
    setMounted(true);

    // Check authentication status on client side
    const checkAuth = () => {
      if (typeof window !== "undefined") {
        const token = localStorage.getItem("accessToken");
        const userData = localStorage.getItem("user");
        setAuthChecked(true);

        // Force component to update based on actual localStorage values
        if (token && userData && !user) {
          router.refresh();
        }
      }
    };

    // Listen for auth state changes
    const handleAuthChange = () => {
      checkAuth();
    };

    // Initial check
    checkAuth();

    // Add event listener for auth state changes
    window.addEventListener("auth-state-changed", handleAuthChange);

    return () => {
      window.removeEventListener("auth-state-changed", handleAuthChange);
    };
  }, []);

  const handleLogout = async () => {
    setShowLogoutConfirm(false);
    logout();

    // Clear localStorage directly to ensure it's removed
    if (typeof window !== "undefined") {
      localStorage.removeItem("user");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    }

    // Force page refresh to ensure all components update
    router.refresh();

    // Add a small delay before redirecting to ensure state is cleared
    await new Promise((resolve) => setTimeout(resolve, 100));
    window.location.href = "/"; // Use window.location for a full page refresh
  };

  const openLogoutConfirm = () => {
    setShowLogoutConfirm(true);
  };

  // Don't render anything during SSR to prevent hydration mismatch
  if (!mounted) {
    return <div className="h-8 w-8 rounded-full bg-gray-200"></div>;
  }

  if (isLoading && !authChecked) {
    return (
      <div className="h-8 w-8 rounded-full bg-gray-200 animate-pulse"></div>
    );
  }

  // Check for both user object and access token directly from localStorage
  const hasAuth = (() => {
    if (typeof window === "undefined") return false;
    const token = localStorage.getItem("accessToken");
    const userData = localStorage.getItem("user");
    return !!(token && userData && user);
  })();

  if (hasAuth) {
    return (
      <div className="relative group dropdown-container" ref={dropdownRef}>
        <button
          aria-label="Open user menu"
          className="flex items-center focus:outline-none text-sm uppercase tracking-widest font-medium transition-all duration-300 px-1.5 py-1"
        >
          <span className="nav-text flex items-center">
            <div className="h-9 w-9 border-[#D6986A] border-[1px] bg-gray-50 flex items-center justify-center overflow-hidden rounded-full mr-2">
              {user?.avatar ? (
                <Image
                  alt="Profile"
                  className="w-full h-full object-cover"
                  fill
                  src={user.avatar}
                />
              ) : (
                <User className="w-5 h-5 text-gray-400" />
              )}
            </div>
          </span>
        </button>

        {/* User dropdown menu */}
        <div className="absolute right-0 top-full mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
          <div className="bg-white rounded shadow-[0_2px_6px_rgba(0,0,0,0.25)] py-2 min-w-[200px] relative z-50">
            <Link
              className="block px-6 py-2 text-sm hover:bg-gray-50 group/link relative z-50"
              href="/profile"
              onMouseEnter={handleArrowHover}
              onMouseLeave={handleArrowLeave}
            >
              <span className="relative inline-block z-50">
                <span className="flex items-center justify-between w-full text-heading">
                  <span className="flex items-center">
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </span>
                </span>
                <span className="absolute left-0 bottom-0 w-full h-[1px] bg-[#D6986A] transform origin-left scale-x-0 transition-transform duration-300 group-hover/link:scale-x-100"></span>
              </span>
            </Link>

            <button
              className="block w-full text-left px-6 py-2 text-sm hover:bg-gray-50 group/link relative z-50"
              onClick={openLogoutConfirm}
              onMouseEnter={handleArrowHover}
              onMouseLeave={handleArrowLeave}
            >
              <span className="relative inline-block z-50">
                <span className="flex items-center justify-between w-full text-heading">
                  <span className="flex items-center">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </span>
                </span>
                <span className="absolute left-0 bottom-0 w-full h-[1px] bg-[#D6986A] transform origin-left scale-x-0 transition-transform duration-300 group-hover/link:scale-x-100"></span>
              </span>
            </button>

            <Dialog
              open={showLogoutConfirm}
              onOpenChange={setShowLogoutConfirm}
            >
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Sign out</DialogTitle>
                  <DialogDescription>
                    Are you sure you want to sign out of your account?
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter className="flex justify-end gap-3">
                  <Button
                    className="rounded"
                    variant="outline"
                    onClick={() => setShowLogoutConfirm(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="rounded"
                    variant="destructive"
                    onClick={handleLogout}
                  >
                    Sign out
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex relative items-center space-x-4">
      <div className="ml-1 relative inline-flex items-center justify-center py-1 font-medium">
        <Link
          className="flex items-center justify-center right-1/4 px-2 relative z-10 font-medium py-2 text-heading"
          href="/auth/login"
        >
          <ScribbleText className="p-2">
            <span className="nav-text">SIGN IN</span>
          </ScribbleText>
        </Link>
      </div>

      {/* <div className="h-10 w-px bg-gray-200"></div>
      <Link
        href="/auth/signup"
        className="text-sm font-medium px-4 py-2 bg-[#D6986A] text-white rounded-md hover:bg-[#c48a60]"
      >
        Sign Up
      </Link> */}
    </div>
  );
};

export default Header;
