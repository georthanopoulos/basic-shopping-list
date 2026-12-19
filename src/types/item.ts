export interface Item {
    id: number;
    name: string;
    quantity: number;
    price: number;
    category: string;
    bought: boolean;
}

export type NewItem = Omit<Item, "id" | "bought">;