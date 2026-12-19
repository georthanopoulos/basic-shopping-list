import Layout from "@/layout/Layout.tsx";
import {useEffect, useState} from "react";
import data from "@/data/data.json";
import ItemList from "@/components/ItemList.tsx";
import type {Item, NewItem} from "@/types/item.ts";
import ItemForm from "@/components/ItemForm.tsx";
import FilterBar from "@/components/FilterBar.tsx";
import Summary from "@/components/Summary.tsx";
import {ALL_CATEGORIES} from "@/data/categories.ts";

function App() {

    const [items, setItems] = useState<Item[]>(data);

    const [filter, setFilter] = useState<string>(ALL_CATEGORIES);

    const visibleItems =
        filter === ALL_CATEGORIES
            ? items
            : items.filter((item) => item.category === filter);

    const toggleBought = (id: number) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id ? {...item, bought: !item.bought} : item
            )
        );
    };

    const addItem = (newItem: NewItem) => {
        setItems((prev) => [...prev, {...newItem, id: Date.now(), bought: false}]);
    };

    const deleteItem = (id: number) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
    };

    const remainingCount = visibleItems.filter((item) => !item.bought).length;

    useEffect(() => {
        document.title = `Shopping List - ${filter}: ${remainingCount} left`;
    }, [filter, remainingCount]);

    return (
        <>
            <Layout>
                <div className="mx-auto max-w-xl p-6">
                    <h1 className="mb-6 text-center text-3xl font-bold">Shopping List</h1>
                    <ItemForm onAdd={addItem}/>
                    <FilterBar selected={filter} onSelect={setFilter}/>
                    <ItemList items={visibleItems} onToggle={toggleBought} onDelete={deleteItem}/>
                    <Summary items={items}/>
                </div>
            </Layout>
        </>
    )
}

export default App