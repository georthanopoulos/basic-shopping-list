import { ALL_CATEGORIES, CATEGORIES } from "@/data/categories.ts";

interface FilterBarProps {
    selected: string;
    onSelect: (category: string) => void;
}

const FilterBar = ({ selected, onSelect }: FilterBarProps) => {
    const options = [ALL_CATEGORIES, ...CATEGORIES];

    return (
        <>
            <div className="mb-4 flex flex-wrap gap-2">
                {options.map((option) => (
                    <button
                        key={option}
                        onClick={() => onSelect(option)}
                        className={`rounded px-3 py-1 ${
                            selected === option ? "bg-blue-600 text-white" : "bg-gray-200"
                        }`}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </>
    )
}

export default FilterBar;