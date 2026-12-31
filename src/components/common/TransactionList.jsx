import {
  useContext,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from "react";
import { AppContext } from "../../context/AppContext";
import { ACTIONS } from "../../constants/actionTypes";
import ConfirmationModal from "./ConfirmationModal";
import { showSuccessToast, showErrorToast } from "../../utils/toast";
import EmptyState from "./EmptyState";
import TransactionCard from "./TransactionCard";

const ITEMS_PER_PAGE = 10;

const TransactionList = ({
  searchTerm,
  selectedCategory,
  selectedType,
  sortBy,
  setEditingTransaction,
}) => {
  const { state, deleteTransaction } = useContext(AppContext);

  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const loadMoreRef = useRef(null);

  // React 18 - Defer search value for better performance
  const deferredSearch = useDeferredValue(searchTerm.trim().toLowerCase());

  // ConfirmationModal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactionToDelete, setTransactionToDelete] = useState(null);

  // Create a copy of transactions
  const filteredTransactions = useMemo(() => {
    let transactions = [...state.transactions];

    // Search
    transactions = transactions.filter((transaction) =>
      transaction.title.toLowerCase().includes(deferredSearch),
    );

    // Category Filter
    if (selectedCategory) {
      transactions = transactions.filter(
        (transaction) => transaction.category === selectedCategory,
      );
    }

    // Type Filter
    if (selectedType) {
      transactions = transactions.filter(
        (transaction) => transaction.type === selectedType,
      );
    }

    // Sorting
    switch (sortBy) {
      case "amountAsc":
        transactions.sort((a, b) => a.amount - b.amount);
        break;

      case "amountDesc":
        transactions.sort((a, b) => b.amount - a.amount);
        break;

      case "dateNewest":
        transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;

      case "dateOldest":
        transactions.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;

      default:
        break;
    }

    return transactions;
  }, [
    state.transactions,
    deferredSearch,
    selectedCategory,
    selectedType,
    sortBy,
  ]);

  const displayedTransactions = filteredTransactions.slice(0, visibleCount);

  const handleDelete = useCallback(
    async (id) => {
      try {
        await deleteTransaction(id);
        showSuccessToast("Transaction deleted successfully!", "🗑️");
      } catch (err) {
        showErrorToast(err.message || "Failed to delete transaction");
      }
    },
    [deleteTransaction],
  );

  const confirmDelete = useCallback(() => {
    if (transactionToDelete !== null) {
      handleDelete(transactionToDelete);

      setTransactionToDelete(null);

      setIsModalOpen(false);
    }
  }, [transactionToDelete, handleDelete]);

  const cancelDelete = useCallback(() => {
    setTransactionToDelete(null);

    setIsModalOpen(false);
  }, []);

  const openDeleteModal = useCallback((id) => {
    setTransactionToDelete(id);
    setIsModalOpen(true);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];

        if (
          firstEntry.isIntersecting &&
          visibleCount < filteredTransactions.length
        ) {
          setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
        }
      },
      {
        threshold: 0.5,
        rootMargin: "100px",
      },
    );

    const currentRef = loadMoreRef.current;

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      observer.disconnect();
    };
  }, [visibleCount, filteredTransactions.length]);

  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [deferredSearch, selectedCategory, selectedType, sortBy]);

  if (filteredTransactions.length === 0) {
    const hasTransactions = state.transactions.length > 0;

    return (
      <EmptyState
        title={
          hasTransactions ? "No Matching Transactions" : "No Transactions Found"
        }
        description={
          hasTransactions
            ? "Try changing your search or filters."
            : "Add your first transaction to get started."
        }
      />
    );
  }

  return (
    <div className="mt-6 space-y-3">
      {displayedTransactions.map((transaction) => (
        <TransactionCard
          key={transaction.id}
          transaction={transaction}
          onEdit={setEditingTransaction}
          onDelete={openDeleteModal}
        />
      ))}

      {visibleCount < filteredTransactions.length && (
        <div ref={loadMoreRef} className="text-center py-6 text-gray-500">
          Loading more transactions...
        </div>
      )}

      <ConfirmationModal
        isOpen={isModalOpen}
        title="Delete Transaction"
        message="Are you sure you want to delete this transaction? This action cannot be undone."
        onCancel={cancelDelete}
        onConfirm={confirmDelete}
      />
    </div>
  );
};

export default TransactionList;
