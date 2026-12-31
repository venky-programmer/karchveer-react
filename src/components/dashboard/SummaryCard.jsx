const SummaryCard = ({ title, value, icon, bgColor, textColor }) => {
  return (
    <div
      className={`${bgColor} rounded-xl shadow-md p-4 sm:p-6 transition-transform sm:hover:scale-[1.03] min-w-0`}
    >
      <div className="flex justify-between items-center gap-3">
        <div className="min-w-0">
          <p className="text-gray-500 text-xs sm:text-sm truncate">{title}</p>

          <h2 className={`text-xl sm:text-2xl font-bold mt-1.5 sm:mt-2 break-words ${textColor}`}>
            {value}
          </h2>
        </div>

        <div className="text-3xl sm:text-4xl shrink-0">{icon}</div>
      </div>
    </div>
  );
};

export default SummaryCard;
