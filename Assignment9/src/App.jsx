
import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

    const [products, setProducts] = useState([]);
    const [message, setMessage] = useState("");

    const API_URL = "https://jsonplaceholder.typicode.com/posts";

    // GET - Fetch Products
    const fetchProducts = async () => {
        try {
            const response = await axios.get(API_URL);

            setProducts(response.data.slice(0, 3));
            setMessage("Products fetched successfully!");
        }
        catch (error) {
            setMessage("Error fetching products!");
        }
    };

    // POST - Add Product
    const addProduct = async () => {
        try {
            const newProduct = {
                title: "Wireless Headphones",
                body: "Bluetooth headphones with noise cancellation"
            };

            const response = await axios.post(API_URL, newProduct);

            const productWithUniqueId = {
                ...response.data,
                id: Date.now()
            };

            setProducts((prevProducts) => [
                ...prevProducts,
                productWithUniqueId
            ]);

            setMessage("Product added successfully!");
        }
        catch (error) {
            setMessage("Error adding product!");
        }
    };

    // PUT - Update Product
    const updateProduct = async () => {
        try {
            const updatedProduct = {
                title: "Updated Laptop",
                body: "Laptop with 16GB RAM and 512GB SSD"
            };

            const response = await axios.put(
                `${API_URL}/1`,
                updatedProduct
            );

            setProducts((prevProducts) =>
                prevProducts.map((product) =>
                    product.id === 1
                        ? { ...product, ...response.data }
                        : product
                )
            );

            setMessage("Product updated successfully!");
        }
        catch (error) {
            setMessage("Error updating product!");
        }
    };

    // DELETE - Remove Product
    const deleteProduct = async () => {
        try {
            await axios.delete(`${API_URL}/1`);

            setProducts((prevProducts) =>
                prevProducts.filter((product) => product.id !== 1)
            );

            setMessage("Product deleted successfully!");
        }
        catch (error) {
            setMessage("Error deleting product!");
        }
    };

    return (
        <div className="container">

            <h1>Product Management System</h1>

            <p className="subtitle">SAMPLE UI DESIGN</p>

            <div className="button-group">

                <button
                    className="fetch-btn"
                    onClick={fetchProducts}
                >
                    Fetch Products
                </button>

                <button
                    className="add-btn"
                    onClick={addProduct}
                >
                    Add Product
                </button>

                <button
                    className="update-btn"
                    onClick={updateProduct}
                >
                    Update Product
                </button>

                <button
                    className="delete-btn"
                    onClick={deleteProduct}
                >
                    Delete Product
                </button>

            </div>

            {message && (
                <p className="message">{message}</p>
            )}

            <h2>Product List</h2>

            <div className="product-list">

                {products.length === 0 ? (
                    <p>No products available. Click Fetch Products.</p>
                ) : (

                    products.map((product) => (
                        <div
                            className="product-card"
                            key={product.id}
                        >

                            <p>
                                <strong>ID:</strong> {product.id}
                            </p>

                            <p>
                                <strong>Product Name:</strong> {product.title}
                            </p>

                            <p>
                                <strong>Description:</strong> {product.body}
                            </p>

                        </div>
                    ))

                )}

            </div>

        </div>
    );
}

export default App;
