import React from "react";
import { Link } from "react-router-dom"; // Add this import

const Footer = () => {
  return (
    <footer className="partner-footer w-full border-t mt-auto py-5">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-sm">
        <aside className="flex items-center gap-2">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <span className="font-display font-extrabold text-base-content ml-1">
              Partner
            </span>
            . All rights reserved.
          </p>
        </aside>

        {/* Change these from <a> tags to <Link to="..."> tags */}
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm" aria-label="Footer navigation">
          <Link to="/about" className="hover:text-primary transition-colors duration-200">
            About
          </Link>
          <Link to="/privacy" className="hover:text-primary transition-colors duration-200">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-primary transition-colors duration-200">
            Terms of Service
          </Link>
          <Link to="/support" className="hover:text-primary transition-colors duration-200">
            Support
          </Link>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
