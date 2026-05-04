import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./style/style.css";
const AddProduct = () => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");
    const[category, setCategory] = useState("");
    const[brand, setBrand] = useState("");
    const [stock, setStock] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const onSumbitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(false);
        try {
            const token = localStorage.getItem("token");
            const formData = new FormData();
            formData.append("name", name);
            formData.append("description", description);
            formData.append("price", price);
            formData.append("category", category);
            formData.append("brand", brand);
            formData.append("stock", stock);
            formData.append("image", image);
            const result = await fetch("http://localhost:5000/api/product", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formData
            });
            const data = await result.json();
            if (!result.ok) {
                const message = typeof data === "string" ? data : (data.message || "Failed to fetch Data");
                throw new Error(message);
            }
            navigate("/view-product");
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }
    }

    return (
        <div className="container">
            <div className="home">
                {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>{error}
                    </div>
                )}
                <h3 className="title">Add Product</h3>
                <form onSubmit={onSumbitForm}>
                    <div className="form-group">
                        <label htmlFor="name">Product Name</label>
                        <input type="text" name="name" required placeholder="Entre..." value={name} onChange={(e) => setName(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea name="description" required placeholder="Entre..." value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
                    </div>

                    <div className="form-group">
                        <label htmlFor="price">Price</label>
                        <input type="text" name="price" required placeholder="Entre..." value={price} onChange={(e) => setPrice(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="image">Image</label>
                        <input type="file" name="image" required onChange={(e) => setImage(e.target.files[0])} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="category">Category</label>
                        <input type="text" name="category" required placeholder="Entre..." value={category} onChange={(e) => setCategory(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="brand">Brand</label>
                        <input type="text" name="brand" required placeholder="Entre..." value={brand} onChange={(e) => setBrand(e.target.value)} />
                    </div>  

                    <div className="form-group">
                        <label htmlFor="stock">Stock</label>
                        <input type="text" name="stock" required placeholder="Entre..." value={stock} onChange={(e) => setStock(e.target.value)} />
                    </div>
                    <br />
                    <button type="submit" className="btn3">Add</button>
                    <p><br /></p>

                </form>

            </div>
        </div>
    )
}
export default AddProduct