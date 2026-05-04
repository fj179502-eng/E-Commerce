import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate, useParams } from "react-router-dom"
const UpdateCart = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [user, setUser] = useState([]);
    const [product, setProduct] = useState([]);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({ user_id: "", product_id: "", quantity: "" });

    useEffect(() => {
        const fetchCart = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/cart/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch cart data");
                }
                setFormData({
                    user_id: data.user_id || "",
                    product_id: data.product_id || "",
                    quantity: data.quantity || "",

                })
            }
            catch (err) {
                console.error(err);
                setError(err.message);
            }
            finally {
                setLoading(false);
            }
        }
        fetchCart();
    }, [id])

    const handleEdiChange = async (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/cart/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData)
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Cart update failed");
            }
            alert("Cart updated successfully");
            navigate("/view-cart");
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/user`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json()
                if (!result.ok) {
                    throw new Error(data.message || "faild to fetch user");
                }
                if (Array.isArray(data)) {
                    setUser(data);
                }
                else if (Array.isArray(data.data)) {
                    setUser(data.data);
                }
                else {
                    setUser([]);
                }
            }
            catch (err) {
                console.error(err);
            }
            finally {
                setLoading(false);
            }
        }
        fetchUser();

    }, []);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/product`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json()
                if (!result.ok) {
                    throw new Error(data.message || "faild to fetch product");
                }
                if (Array.isArray(data)) {
                    setProduct(data);
                }
                else if (Array.isArray(data.data)) {
                    setProduct(data.data);
                }
                else {
                    setProduct([]);
                }
            }
            catch (err) {
                console.error(err);
            }
            finally {
                setLoading(false);
            }
        }
        fetchProduct();

    }, []);

    return (
        <div className="container">
            <div className="home">
                {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>{error}
                    </div>
                )}

                <h3 className="title">Update Cart</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group">
                        <label htmlFor="user" >User</label>
                        <select id="user_id" name="user_id" required value={formData.user_id} onChange={handleEdiChange}>
                            <option value="">Select</option>
                            {
                                user.length > 0 ? (
                                    user.map((u) => (
                                        <option key={u.user_id} value={u.user_id}>{u.name}</option>
                                    ))
                                ) : (
                                    <option disabled>No user available</option>
                                )}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="product" >Product</label>
                        <select id="product_id" name="product_id" required value={formData.product_id} onChange={handleEdiChange}>
                            <option value="">Select</option>
                            {
                                product.length > 0 ? (
                                    product.map((p) => (
                                        <option key={p.product_id} value={p.product_id}>{p.name}</option>
                                    ))
                                ) : (
                                    <option disabled>No product available</option>
                                )}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="quantity">Quantity</label>
                        <input type="number" name="quantity" required placeholder="Enter..." value={formData.quantity} onChange={handleEdiChange} />
                    </div>

                    <br />
                    <button type="submit" className="btn2">Update</button>

                </form>

            </div>
        </div>
    )
}
export default UpdateCart;