import type {Item} from "@/types/item.ts";
import ItemRow from "@/components/ItemRow.tsx";

interface ItemListProps {
    items: Item[];
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
}

const ItemList = ({items, onToggle, onDelete}: ItemListProps) => {
    return (
        <>
            <ul>
                {items.map((item) => (
                    <ItemRow
                        key={item.id}
                        item={item}
                        onToggle={onToggle}
                        onDelete={onDelete}
                    />
                ))}
            </ul>
        </>
    )
}

export default ItemList;