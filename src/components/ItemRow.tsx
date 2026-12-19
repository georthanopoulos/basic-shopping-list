import type {Item} from "@/types/item.ts";

interface ItemRowProps {
    item: Item;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
}

const ItemRow = ({item, onToggle, onDelete}: ItemRowProps) => {
    return (
        <>
            <li className="flex items-center justify-between gap-4 border-b py-2">
                <div className="flex items-center gap-3">
                    <input
                        type="checkbox"
                        checked={item.bought}
                        onChange={() => onToggle(item.id)}
                    />
                    <span className={item.bought ? "text-gray-400 line-through" : ""}>
                    {item.name}
                </span>
                </div>
                <div className="flex items-center gap-4">
                    <span>{item.quantity} x {item.price}€</span>
                    <button
                        onClick={() => onDelete(item.id)}
                        className="rounded bg-red-500 px-2 py-1 text-white"
                    >
                        Delete
                    </button>
                </div>
            </li>
        </>
    )
}

export default ItemRow;