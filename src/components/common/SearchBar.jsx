import React from "react";

const SearchBar = ({ searchTerm, setSearchTerm, isPending }) => {
  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Search by title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full bg-white border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {isPending && <p className="text-sm text-blue-600 mt-2">Searching...</p>}
    </div>
  );
};

export default SearchBar;
