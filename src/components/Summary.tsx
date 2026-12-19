import type { Item } from "@/types/item.ts";

interface SummaryProps {
    items: Item[];
}

const Summary = ({ items }: SummaryProps) => {
    const total = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
    const remaining = items
        .filter((item) => !item.bought)
        .reduce((sum, item) => sum + item.quantity * item.price, 0);

    return (
        <>
            <div className="mt-6 space-y-1 text-right">
                <p>Total: <strong>{total.toFixed(2)}€</strong></p>
                <p>Left to buy: <strong>{remaining.toFixed(2)}€</strong></p>
            </div>
        </>
    )
}

export default Summary;