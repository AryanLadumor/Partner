import React, { useState } from "react";
import StaticLayout from "../components/layout/StaticLayout";

const SupportPage = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <StaticLayout title="Developer Support Hub" badge="Contact Cluster Support">
      <div className="space-y-4">
        <p>
          Encountered a system exception or have feature optimization feedback? Submit an issue directly to the core maintainer or open a trace ticket below.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Support Actions Side Block */}
          <div className="space-y-4 bg-base-100 p-5 border border-base-300 rounded-3xl">
            <h4 className="font-bold text-base-content text-base">🔧 Repository Diagnostics</h4>
            <p className="text-sm text-base-content/75 leading-relaxed">
              If you discover an issue with the REST endpoints or real-time web socket channels, log an engineering ticket in the main repository stack.
            </p>
            <a 
              href="mailto:aryanladumor666@gmail.com" 
              className="btn partner-quiet-button w-full h-11 font-bold"
            >
              Email Technical Support
            </a>
          </div>

          {/* Simulated Quick Feedback Form */}
          <div className="space-y-3">
            <h4 className="font-bold text-base-content text-base">✉️ Quick Help Ticket</h4>
            {submitted ? (
              <div className="alert alert-success text-xs font-bold rounded-xl animate-fadeIn">
                ✓ Diagnostic message logged successfully!
              </div>
            ) : (
              <div className="space-y-2.5">
                <input 
                  type="text" 
                  placeholder="Ticket Subject" 
                  className="input partner-field w-full h-11 bg-base-100"
                />
                <textarea 
                  placeholder="Describe your runtime issue or feature suggestion..." 
                  className="textarea partner-field w-full h-24 bg-base-100 p-4"
                />
                <button 
                  onClick={() => setSubmitted(true)}
                  className="btn btn-primary w-full h-11 font-bold"
                >
                  Submit Diagnostic Ticket
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </StaticLayout>
  );
};

export default SupportPage;
