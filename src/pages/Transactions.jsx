import { useContext, useState, useTransition } from "react";
import { AppContext } from "../context/AppContext";
import AddTransactionForm from "../components/forms/AddTransactionForm";
import TransactionList from "../components/common/TransactionList";
import SearchBar from "../components/common/SearchBar";
import TransactionFilters from "../components/common/TransactionFilters";

const Transactions = () => {
  const { state } = useContext(AppContext);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isPending, startTransition] = useTransition();
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [sortBy, setSortBy] = useState("");

  const handleSearch = (value) => {
    startTransition(() => {
      setSearchTerm(value);
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Transactions</h1>

      <AddTransactionForm
        editingTransaction={editingTransaction}
        setEditingTransaction={setEditingTransaction}
      />

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={handleSearch}
        isPending={isPending}
      />

      <TransactionFilters
        categories={state.categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <TransactionList
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        selectedType={selectedType}
        sortBy={sortBy}
        setEditingTransaction={setEditingTransaction}
      />
    </div>
  );
};

export default Transactions;
