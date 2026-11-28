import React, { useEffect, useState } from "react";
import apiCall from "../../utils/axiosInstance";
import ConnectionsCard from "./ConnectionsCard";

const Connections = () => {
  const [userConnections, setUserConnections] = useState(null);

  useEffect(() => {
    const getUserConnections = async () => {
      try {
        const res = await apiCall.get("/user/connections");
        setUserConnections(res.data.connections);
      } catch (error) {
        console.error("Error fetching connections:", error);
        setUserConnections([]);
      }
    };
    getUserConnections();
  }, []);

  // Loading State Spinner Placeholder
  if (!userConnections) {
    return (
      <div className="flex justify-center items-center min-h-[50vh] w-full">
        <span className="loading loading-infinity loading-lg text-primary"></span>
      </div>
    );
  }

  // Empty State Fallback View Panel
  if (userConnections.length === 0) {
    return (
      <div className="partner-empty flex flex-col items-center justify-center text-center min-h-[50vh] w-full max-w-xl mx-auto px-4 py-8 animate-fadeIn">
        <div className="partner-empty-mark" aria-hidden="true">
          🤝
        </div>
        <h3 className="partner-heading">No Connections Yet</h3>
        <p className="text-base mt-4 leading-relaxed">
          Keep exploring the discover feed! Connect with local developers to start building your tech network.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Tab Context Section Header */}
      <div className="mb-6">
        <h2 className="partner-heading">
          Your Network
        </h2>
        <p className="text-base text-base-content/75 mt-3">
          {userConnections.length} Active {userConnections.length === 1 ? "Connection" : "Connections"}
        </p>
      </div>

      {/* Dynamic Multi-Column Responsive Grid System
          - 1 column on standard mobile viewports
          - 2 columns on tablet screens
          - 3 columns on full desktop monitors
      */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
        {userConnections.map((connection) => (
          <ConnectionsCard key={connection._id} user={connection} />
        ))}
      </div>
    </div>
  );
};

export default Connections;
