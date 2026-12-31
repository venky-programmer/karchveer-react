const EmptyState = ({ title, description, buttonText, onButtonClick }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="text-6xl mb-4">📭</div>

      <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>

      <p className="mt-2 text-gray-500 max-w-md">{description}</p>

      {buttonText && onButtonClick && (
        <button
          onClick={onButtonClick}
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
        >
          {buttonText}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
