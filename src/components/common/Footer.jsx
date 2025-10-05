import React from "react";
import Button from "../ui/Button";

const Footer = () => {
  return (
    <footer className="w-full bg-green-900">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[68px]">
        <div className="flex flex-col lg:flex-row justify-between items-start py-14 gap-8 lg:gap-0">
          {/* Left Section - Logo and Newsletter */}
          <div className="flex flex-col gap-[68px] w-full lg:w-[22%]">
            {/* Logo */}

            <div className="flex items-center gap-2">
              <img
                src="/images/img_footer_logo.png"
                alt="StoreOne Logo"
                className="w-8 h-8"
              />
              <span className="text-xl lg:text-2xl font-bold text-white-900 font-['Plus_Jakarta_Sans']">
                StoreOne
              </span>
            </div>
            {/* Newsletter Section */}
            <div className="flex flex-col gap-[18px] w-full">
              <h3 className="text-md font-semibold leading-[21px] text-text-primary-foreground font-['Plus_Jakarta_Sans']">
                Subscribe to Our NewsLetter
              </h3>

              {/* Newsletter Input */}
              <div className="flex justify-between items-center bg-[#d9d9d9] rounded-3xl p-[6px_8px] gap-2">
                <span className="text-sm font-medium leading-sm text-text-muted font-['Plus_Jakarta_Sans'] ml-[10px] flex-1">
                  Your email address
                </span>
                <Button
                  text="Subscribe"
                  text_font_size="12"
                  text_font_family="Plus Jakarta Sans"
                  text_font_weight="500"
                  text_line_height="16px"
                  text_color="#ffffff"
                  fill_background_color="#5da96a"
                  border_border_radius="14px"
                  padding="6px"
                  layout_width="auto"
                  margin="0"
                  position="relative"
                  variant="primary"
                  size="small"
                  className=""
                  onClick={() => {}}
                />
              </div>

              {/* Social Media Icons */}
              <div className="flex gap-[14px] items-center">
                <button className="bg-bg-secondary-background rounded-2xl p-[2px] hover:opacity-80 transition-opacity">
                  <img
                    src="/images/img_facebook_icon.svg"
                    alt="Facebook"
                    className="w-8 h-8"
                  />
                </button>
                <button className="bg-bg-secondary-background rounded-2xl p-1 hover:opacity-80 transition-opacity">
                  <img
                    src="/images/img_x_icon.svg"
                    alt="X (Twitter)"
                    className="w-8 h-8"
                  />
                </button>
                <button className="bg-bg-secondary-background rounded-2xl p-1 hover:opacity-80 transition-opacity">
                  <img
                    src="/images/img_instagram_icon.svg"
                    alt="Instagram"
                    className="w-8 h-8"
                  />
                </button>
                <button className="bg-bg-secondary-background rounded-2xl p-1 hover:opacity-80 transition-opacity">
                  <img
                    src="/images/img_youtube_icon.svg"
                    alt="YouTube"
                    className="w-8 h-8"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Right Section - Links */}
          <div className="flex flex-col md:flex-row justify-between items-start w-full lg:w-[64%] gap-8 md:gap-4 mt-3 mr-0 md:mr-[42px] mb-9">
            {/* Support and Legal Columns */}
            <div className="flex flex-col md:flex-row justify-between items-start w-full md:w-[52%] gap-8 md:gap-4">
              {/* Support Column */}
              <div className="flex flex-col gap-[26px] w-full md:w-[60%]">
                <h3 className="text-xl font-bold leading-2xl text-text-primary-foreground font-['Plus_Jakarta_Sans']">
                  Support
                </h3>
                <ul className="flex flex-col gap-[14px]">
                  <li>
                    <a
                      href="#"
                      className="text-lg font-semibold leading-xl text-text-primary-foreground font-['Plus_Jakarta_Sans'] hover:opacity-80 transition-opacity"
                    >
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-lg font-semibold leading-xl text-text-primary-foreground font-['Plus_Jakarta_Sans'] hover:opacity-80 transition-opacity"
                    >
                      Return & Exchange
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-lg font-semibold leading-xl text-text-primary-foreground font-['Plus_Jakarta_Sans'] hover:opacity-80 transition-opacity"
                    >
                      Shipping
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-lg font-semibold leading-xl text-text-primary-foreground font-['Plus_Jakarta_Sans'] hover:opacity-80 transition-opacity"
                    >
                      Size Chart
                    </a>
                  </li>
                </ul>
              </div>

              {/* Legal Column */}
              <div className="flex flex-col gap-[26px] w-full md:w-auto self-center">
                <h3 className="text-xl font-bold leading-2xl text-text-primary-foreground font-['Plus_Jakarta_Sans']">
                  Legal
                </h3>
                <ul className="flex flex-col gap-[14px]">
                  <li>
                    <a
                      href="#"
                      className="text-lg font-semibold leading-xl text-text-primary-foreground font-['Plus_Jakarta_Sans'] hover:opacity-80 transition-opacity"
                    >
                      Cookies Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-lg font-semibold leading-xl text-text-primary-foreground font-['Plus_Jakarta_Sans'] hover:opacity-80 transition-opacity"
                    >
                      Terms & Condition
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-lg font-semibold leading-xl text-text-primary-foreground font-['Plus_Jakarta_Sans'] hover:opacity-80 transition-opacity"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-lg font-semibold leading-xl text-text-primary-foreground font-['Plus_Jakarta_Sans'] hover:opacity-80 transition-opacity"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-lg font-semibold leading-xl text-text-primary-foreground font-['Plus_Jakarta_Sans'] hover:opacity-80 transition-opacity"
                    >
                      Contact Us
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Column */}
            <div className="flex flex-col w-full md:w-auto">
              <h3 className="text-xl font-bold leading-2xl text-text-primary-foreground font-['Plus_Jakarta_Sans'] mb-6">
                Contact
              </h3>

              {/* Address */}
              <div className="flex gap-4 items-start mb-6 ml-[14px]">
                <img
                  src="/images/img_frame_26086770.svg"
                  alt="Location"
                  className="w-10 h-10 flex-shrink-0"
                />
                <p className="text-lg font-semibold leading-xl text-text-primary-foreground font-['Plus_Jakarta_Sans'] self-center">
                  Professional Services Hub 123 Main Street, Suite 456 New York,
                  NY 10001 USA
                </p>
              </div>

              {/* Email */}
              <div className="flex gap-5 items-center mb-5 ml-[18px]">
                <img
                  src="/images/img_envelope_icon.svg"
                  alt="Email"
                  className="w-8 h-8"
                />
                <p className="text-lg font-semibold leading-xl text-text-primary-foreground font-['Plus_Jakarta_Sans'] self-end">
                  help@storeone.com
                </p>
              </div>

              {/* Payment Methods */}
              <div className="flex gap-[22px] items-center mt-5 ml-[18px]">
                <img
                  src="/images/img_frame_26086772.png"
                  alt="Payment Method 1"
                  className="w-[120px] h-10"
                />
                <img
                  src="/images/img_frame_26086773.png"
                  alt="Payment Method 2"
                  className="w-[120px] h-10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
