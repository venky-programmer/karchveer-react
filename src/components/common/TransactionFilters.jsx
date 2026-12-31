const TransactionFilters = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  selectedType,
  setSelectedType,
  sortBy,
  setSortBy,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
      {/* Category */}

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="w-full bg-white border border-gray-200 rounded-xl p-2.5 sm:p-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Categories</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      {/* Type */}

      <select
        value={selectedType}
        onChange={(e) => setSelectedType(e.target.value)}
        className="w-full bg-white border border-gray-200 rounded-xl p-2.5 sm:p-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Types</option>

        <option value="income">Income</option>

        <option value="expense">Expense</option>
      </select>

      {/* Sort */}

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="w-full bg-white border border-gray-200 rounded-xl p-2.5 sm:p-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Sort By</option>

        <option value="amountAsc">Amount ↑</option>

        <option value="amountDesc">Amount ↓</option>

        <option value="dateNewest">Date (Newest)</option>

        <option value="dateOldest">Date (Oldest)</option>
      </select>
    </div>
  );
};

export default TransactionFilters;
