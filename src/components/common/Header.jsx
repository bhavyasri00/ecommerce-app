import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import CartDropdown from "./CartDropdown";

const Header = () => {
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { getTotalItems } = useCart();

  // Conditional header rendering based on route
  const isSpecialHeader = ["/pay", "/checkout", "/order-success"].includes(
    location.pathname
  );

  return (
    <header
      id="header-root"
      className={`w-full border-b shadow-sm sticky top-0 z-50 ${
        isSpecialHeader
          ? "bg-gray-100 border-gray-300"
          : "bg-white border-gray-200"
      }`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Left Section - Logo */}
          <div className="flex items-center gap-2">
            <img
              src="images/img_frame.svg"
              alt="StoreOne Logo"
              className="w-8 h-8"
            />
            <span className="text-xl lg:text-2xl font-bold text-gray-900 font-['Plus_Jakarta_Sans']">
              StoreOne
            </span>
          </div>

          {/* Center Section - Navigation & Search */}
          <div className="hidden lg:flex items-center space-x-8 flex-1 max-w-4xl mx-8">
            {/* Navigation Menu */}
            <nav className="flex items-center space-x-8">
              <button className="text-lg font-semibold text-green-600 hover:text-green-700 transition-colors font-['Plus_Jakarta_Sans']">
                Home
              </button>

              <div className="relative group">
                <button className="flex items-center gap-2 text-lg font-semibold text-gray-900 hover:text-gray-700 transition-colors font-['Plus_Jakarta_Sans']">
                  Category
                  <img
                    src="/images/img_vector.svg"
                    alt="Dropdown"
                    className="w-4 h-2"
                  />
                </button>

                {/* Dropdown Menu */}
                <div className="absolute top-full left-0 hidden group-hover:block bg-white shadow-lg rounded-lg py-2 min-w-[150px] z-50 mt-1">
                  <a
                    href="#"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 font-['Plus_Jakarta_Sans']"
                  >
                    Clothing
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 font-['Plus_Jakarta_Sans']"
                  >
                    Shoes
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 font-['Plus_Jakarta_Sans']"
                  >
                    Accessories
                  </a>
                </div>
              </div>

              <button className="text-lg font-semibold text-gray-900 hover:text-gray-700 transition-colors font-['Plus_Jakarta_Sans']">
                Promo
              </button>
            </nav>

            {/* Search Bar */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full pl-12 pr-4 py-3 text-gray-700 bg-gray-100 rounded-full border-none focus:outline-none focus:ring-2 focus:ring-green-500 font-['Plus_Jakarta_Sans'] text-base"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  <img
                    src="/images/img_search.svg"
                    alt="Search"
                    className="w-5 h-5"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - Icons */}
          <div className="flex items-center space-x-4 relative">
            {/* UK Flag Language Selector with Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:opacity-80 transition-opacity">
                <div className="w-8 h-6 bg-blue-600 relative rounded overflow-hidden">
                  {/* UK Flag representation */}
                  <div className="absolute inset-0 bg-blue-600">
                    <div
                      className="absolute inset-0 bg-red-600"
                      style={{
                        clipPath:
                          "polygon(0 0, 100% 0, 50% 50%, 0 0), polygon(100% 0, 100% 100%, 50% 50%, 100% 0), polygon(100% 100%, 0 100%, 50% 50%, 100% 100%), polygon(0 100%, 0 0, 50% 50%, 0 100%)",
                      }}
                    ></div>
                    <div className="absolute top-0 left-0 w-full h-1 bg-red-600"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-red-600"></div>
                    <div className="absolute top-0 left-0 w-1 h-full bg-red-600"></div>
                    <div className="absolute top-0 right-0 w-1 h-full bg-red-600"></div>
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white transform -translate-y-1/2"></div>
                    <div className="absolute top-0 left-1/2 w-0.5 h-full bg-white transform -translate-x-1/2"></div>
                  </div>
                </div>
                <img
                  src="/images/img_vector.svg"
                  alt="Dropdown"
                  className="w-3 h-2"
                />
              </button>
            </div>

            {/* Favorites with Badge */}
            <div className="relative">
              <button className="p-2 hover:opacity-80 transition-opacity">
                <img
                  src="/images/img_favorite_icon.svg"
                  alt="Favorites"
                  className="w-6 h-6"
                />
              </button>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center font-['Plus_Jakarta_Sans']">
                11
              </span>
            </div>

            {/* User Account with Dropdown */}
            <div className="relative">
              <button
                className="p-2 hover:opacity-80 transition-opacity"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              >
                <img
                  src="/images/img_user_alt.svg"
                  alt="User Account"
                  className="w-6 h-6"
                />
              </button>

              {/* User Account Dropdown */}
              {userDropdownOpen && (
                <div className="absolute top-full right-0 bg-white shadow-lg rounded-lg py-4 px-6 min-w-[200px] z-50 mt-2 border border-gray-200">
                  <div className="flex flex-col items-center space-y-3">
                    <button className="text-gray-700 hover:text-gray-900 transition-colors font-['Plus_Jakarta_Sans'] text-sm">
                      Register your account
                    </button>

                    <div className="text-gray-400 font-['Plus_Jakarta_Sans'] text-xs">
                      OR
                    </div>

                    <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors font-['Plus_Jakarta_Sans'] text-sm font-medium">
                      Login to your account
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Shopping Cart with Badge */}
            <div className="relative">
              <button
                onClick={() => setCartOpen(!cartOpen)}
                className="bg-gray-800 text-white p-3 rounded-full hover:bg-gray-700 transition-colors inline-block"
                aria-label="Toggle shopping cart"
              >
                <img
                  src="/images/img_cart_icon.svg"
                  alt="Shopping Cart"
                  className="w-6 h-6"
                />
              </button>
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-sm font-bold w-6 h-6 rounded-full flex items-center justify-center font-['Plus_Jakarta_Sans']">
                  {getTotalItems()}
                </span>
              )}
              {cartOpen && (
                <div className="absolute right-0 top-full mt-2 z-50">
                  <CartDropdown />
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="block lg:hidden p-2"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              {/* Search Bar Mobile */}
              <div className="px-2">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search"
                    className="w-full pl-12 pr-4 py-3 text-gray-700 bg-gray-100 rounded-full border-none focus:outline-none focus:ring-2 focus:ring-green-500 font-['Plus_Jakarta_Sans'] text-base"
                  />
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                    <img
                      src="/images/img_search.svg"
                      alt="Search"
                      className="w-5 h-5"
                    />
                  </div>
                </div>
              </div>

              {/* Mobile Navigation */}
              <nav className="flex flex-col space-y-2 px-2">
                <button className="text-left text-lg font-semibold text-green-600 py-2 font-['Plus_Jakarta_Sans']">
                  Home
                </button>
                <button className="text-left text-lg font-semibold text-gray-900 py-2 font-['Plus_Jakarta_Sans']">
                  Category
                </button>
                <button className="text-left text-lg font-semibold text-gray-900 py-2 font-['Plus_Jakarta_Sans']">
                  Promo
                </button>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
