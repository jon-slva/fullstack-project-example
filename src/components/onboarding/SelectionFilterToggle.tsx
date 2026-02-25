interface SelectionFilterToggleProps<T> {
  selected: T[];
  setSelected: React.Dispatch<React.SetStateAction<T[]>>;
}

function SelectionFilterToggle<T>({
  selected,
  setSelected,
}: SelectionFilterToggleProps<T>) {
  return (
    <div className="w-96 h-12 mx-auto flex rounded-full border border-gray-300 overflow-hidden">
      {/* SELECTED BUTTON */}
      <button
        className={`flex-1 font-medium text-sm rounded-l-full flex items-center justify-center gap-2 transition-all duration-300 ease-in-out ${
          selected.length > 0
            ? 'bg-gray-700 text-white hover:bg-gray-800'
            : 'bg-white text-gray-700 hover:bg-gray-50'
        }`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`transition-all duration-300 ${
            selected.length > 0 ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}
        >
          <path
            d="M13.3346 4L6.0013 11.3333L2.66797 8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Selected
      </button>

      {/* DESELECT ALL BUTTON */}
      <button
        className="flex-1 bg-white text-gray-700 font-medium text-sm rounded-r-full flex items-center justify-center transition-colors hover:bg-gray-50"
        onClick={() => setSelected([])}
      >
        Deselect all
      </button>
    </div>
  );
}

export default SelectionFilterToggle;
