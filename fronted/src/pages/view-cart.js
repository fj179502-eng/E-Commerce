import React,{useState,useEffect} from "react";
import "./style/style.css";
import {Link} from "react-router-dom";
const ViewCart=()=>{
    const[cart,setCart]=useState([]);
    const[user,setUser]=useState([]);
    const[product,setProduct]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);

    useEffect(()=>{
        const fetchCart=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/cart`,{
                    method:"GET",
                    headers:{Authorization:`Berar ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch cart");
                }
                if(Array.isArray(data)){
                    setCart(data);
                }
                else if(Array.isArray(data.data)){
                    setCart(data.data);
                }
                else{
                    setCart([]);
                }
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchCart();
    })

      useEffect(()=>{
            const fetchUser=async()=>{
                try{
                    const token=localStorage.getItem("token");
                    const result=await fetch(`http://localhost:5000/api/user`,{
                        headers:{Authorization:`Bearer ${token}`}
                    })
                    const data=await result.json()
                    if(!result.ok){
                        throw new Error(data.message||"faild to fetch user");
                    }
                    if(Array.isArray(data)){
                        setUser(data);
                    }
                    else if(Array.isArray(data.data)){
                        setUser(data.data);
                    }
                    else{
                        setUser([]);
                    }
                }
                catch(err){
                    console.error(err);
                }
                finally{
                    setLoading(false);
                }
            }
            fetchUser();
    
        },[]);
    
           useEffect(()=>{
            const fetchProduct=async()=>{
                try{
                    const token=localStorage.getItem("token");
                    const result=await fetch(`http://localhost:5000/api/product`,{
                        headers:{Authorization:`Bearer ${token}`}
                    })
                    const data=await result.json()
                    if(!result.ok){
                        throw new Error(data.message||"faild to fetch product");
                    }
                    if(Array.isArray(data)){
                        setProduct(data);
                    }
                    else if(Array.isArray(data.data)){
                        setProduct(data.data);
                    }
                    else{
                        setProduct([]);
                    }
                }
                catch(err){
                    console.error(err);
                }
                finally{
                    setLoading(false);
                }
            }
            fetchProduct();
    
        },[]);

   const deleteCart= async (id) => {
    if (!window.confirm("Are you sure you want to delete the cart?")) return;

    try {
        const token = localStorage.getItem("token");

        const result = await fetch(`http://localhost:5000/api/cart/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const text = await result.text();
        const data = text ? JSON.parse(text) : {};

        if (!result.ok) {
            throw new Error(data.message || "Cart delete failed");
        }

       
      setCart(prev =>prev.filter(c => String(c.cart_id) !== String(id)));

    } catch (err) {
        console.error(err);
        setError(err.message);
    }
};



    return (
        <div className="container">
            <div className="home1">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title">View Cart</h3>

                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>User</th>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            cart.length==0 ? (
                                <tr>
                                    <td colSpan="7" align="center">Data is not found</td>
                                </tr>
                            ):(
                                cart.map((c,index)=>{
                                    return(
                                        <tr key={c.cart_id}>
                                            <td>{index+1}</td>
                                            <td>
                                                {
                                                    user.find(u=>String(u.user_id)===String(c.user_id))?.name||"N/A"
                                                }
                                            </td>
                                             <td>
                                                {
                                                    product.find(p=>String(p.product_id)===String(c.product_id))?.name || "N/A"
                                                }
                                            </td>
                                            <td>{c.quantity}</td>
                                            <td>
                                                <Link to={`/update-cart/${c.cart_id}`} className="btn btn-success ">Edit</Link> &nbsp;
                                                <button onClick={()=>deleteCart(c.cart_id)} className="btn btn-danger" >Delete</button>
                                            </td>
                                        </tr>
                                    )
                                })
                            )
                        }
                    </tbody>

                </table>

            </div>
        </div>
    )
}
export default ViewCart;