import React, { useState } from "react";

const AddProductForm = ({ products, setProducts }) => {
    const [name, setName] = useState("");
    const [origin, setOrigin] = useState("Kenyan");
    const [price, setPrice] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name || !price) {
            alert("Please fill in all fields");
            return;
        }

        const newProduct = {
            name,
            origin,
            price: parseFloat(price),
        };

        try {
            const response = await fetch("/api/products", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newProduct),
            });

            const savedProduct = await response.json();

            setProducts([...products, savedProduct]);

            setName("");
            setOrigin("Kenyan");
            setPrice("");
        } catch (error) {
            console.error("Error adding product:", error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mb-10 bg-white p-6 rounded shadow">
            <input
                type="text"
                placeholder="Product name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border p-2 w-full mb-3"
            />

            <input
                type="text"
                placeholder="Origin"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="border p-2 w-full mb-3"
            />

            <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="border p-2 w-full mb-3"
            />

            <button
                type="submit"
                className="bg-orange-500 text-white px-4 py-2 rounded"
            >
                Add Product
            </button>
        </form>
    );
};

export default AddProductForm;