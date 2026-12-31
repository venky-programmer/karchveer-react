const SkeletonCard = () => {
  return (
    <div className="bg-white rounded-lg shadow p-4 animate-pulse">
      <div className="h-5 w-1/3 bg-gray-300 rounded mb-3"></div>

      <div className="h-4 w-1/4 bg-gray-200 rounded mb-2"></div>

      <div className="h-4 w-1/5 bg-gray-200 rounded"></div>
    </div>
  );
};

export default SkeletonCard;
