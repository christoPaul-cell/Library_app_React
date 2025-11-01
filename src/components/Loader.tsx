import React from "react";

export const Loader: React.FC = () => {
  return (
    <div className="loader">
      <div className="spinner"></div>
      <p className="text-gray-600 dark:text-gray-300 mt-2">Chargement...</p>
    </div>
  );
};
