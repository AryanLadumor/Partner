import React from "react";
import { Link } from "react-router-dom";

const StaticLayout = ({ title, badge, children }) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 animate-fadeIn">
      {/* Top Breadcrumb Navigation */}
      <div className="mb-6 border-b border-base-300 pb-5">
        <Link
          to="/"
          className="partner-link inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
        >
          <span>‹</span> Back to Discover Feed
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4">
          <h1 className="partner-heading">
            {title}
          </h1>
          {badge && (
            <span className="badge partner-skill sm:self-center self-start">
              {badge}
            </span>
          )}
        </div>
      </div>

      {/* Main Document Body */}
      <div className="partner-panel partner-document p-5 sm:p-9 space-y-6 text-base">
        {children}
      </div>
    </div>
  );
};

export default StaticLayout;
