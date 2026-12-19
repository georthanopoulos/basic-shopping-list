import {useRef, useState} from "react";
import type {NewItem} from "@/types/item.ts";
import {CATEGORIES} from "@/data/categories.ts";

interface ItemFormProps {
    onAdd: (item: NewItem) => void;
}

const ItemForm = ({onAdd}: ItemFormProps) => {
    const [name, setName] = useState("");
    const [quantity, setQuantity] = useState("1");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState(CATEGORIES[0]);
    const nameRef = useRef<HTMLInputElement>(null);

    const [error, setError] = useState("");

    const handleAdd = () => {
        const qty = Number(quantity);
        const prc = Number(price);

        if (name.trim() === "") {
            setError("Name is required");
            return;
        }
        if (!/\p{L}/u.test(name)) {
            setError("Name must contain at least one letter");
            return;
        }
        if (qty < 1) {
            setError("Quantity must be at least 1");
            return;
        }
        if (price === "" || prc < 0) {
            setError("Price is required");
            return;
        }

        setError("");
        onAdd({name: name.trim(), quantity: qty, price: prc, category});
        setName("");
        setQuantity("1");
        setPrice("");
        nameRef.current?.focus();
    };

    return (
        <>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    handleAdd();
                }}
                className="mb-6 grid grid-cols-2 gap-3"
            >
                <input
                    ref={nameRef}
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                    className="col-span-2 rounded border px-3 py-2"
                />
                <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="Quantity"
                    className="rounded border px-3 py-2"
                />
                <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Price"
                    className="rounded border px-3 py-2"
                />
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="rounded border px-3 py-2"
                >
                    {CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
                <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white">
                    Add
                </button>
                {error && (
                    <p className="col-span-2 text-sm text-red-600">{error}</p>
                )}
            </form>
        </>
    )
}

export default ItemForm;