import { useState, useEffect } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";

const ViewProduct = () => {
    const [product, setProduct] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/product`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch product data");
                }
                // setProduct(data);
                  if (Array.isArray(data)) {
                    setProduct(data);
                }
                else if (Array.isArray(data.data)) {
                    setProduct(data.data)
                }
                else {
                    setProduct([]);
                }

            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, []);


    const deleteProduct=async(id)=>{
        if(!window.confirm("Are you sure you went to delete the product")) return ;
        try{
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:5000/api/product/${id}`,{
                mehtod:"DELETE",
                headers:{Authorization:`Bearer ${token}`}
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"product delete faild");
            }
            setProduct(prev => prev.filter(p => String(p.product_id) !== String(id)));
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }

    }

    return (
        <div className="container">
            <div className="home1">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title">View Product</h3>
                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Product Name</th>
                            <th>Description</th>
                            <th>Price</th>
                            <th>Image</th>
                            <th>Category</th>
                            <th>Brand</th>
                            <th>Stock</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {product.length === 0 ? (
                            <tr>
                                <td colSpan="8" align="center">
                                    {loading ? "Loading..." : "Data not found"}
                                </td>
                            </tr>
                        ) : (
                            product.map((p, index) => (
                                <tr key={p.product_id}>
                                    <td>{index + 1}</td>
                                    <td>{p.name}</td>
                                    <td>{p.description}</td>
                                    <td>{p.price}</td>
                                    <td>
                                        <img src={`http://localhost:5000/uploads/${p.image}`} width="100"/>
                                    </td>
                                    <td>{p.category}</td>
                                    <td>{p.brand}</td>
                                    <td>{p.stock}</td>
                                    <td>
                                        <Link to={`/update-product/${p.product_id}`} className="btn btn-success" >Edit</Link> &nbsp;
                                        <button onClick={()=>deleteProduct(p.product_id)} className="btn btn-danger" >Delete</button>
                                    </td>


                                </tr>
                            ))
                        )}
                    </tbody>

                </table>
            </div>
        </div>
    );
};

export default ViewProduct;