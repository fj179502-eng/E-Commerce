import React,{useState,useEffect} from "react";
import "./style/style.css";
import {useNavigate} from "react-router-dom";
const AddCart=()=>{
    const[userId,setUserId]=useState("");
    const[productId,setProductId]=useState("");
    const[quantity,setQuantity]=useState("");
    const[user,setUser]=useState([]);
    const[product,setProduct]=useState([]);
    const navigate=useNavigate();
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);

    const onSubmitForm=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const body={user_id:userId,product_id:productId,quantity:quantity};
            const result=await fetch(`http://localhost:5000/api/cart`,{
                method:"POST",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(body),
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"Faild to fetch cart");
            }
            console.log("Cart Add",data);
            navigate("/view-cart");
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
        finally{
            setLoading(false);
        }
    }
    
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



    return (
        <div className="container">
            <div className="home">
                  {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>{error}
                    </div>
                )}

                <h3 className="title">Add Cart</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label htmlFor="user" >User</label>
                        <select id="userId" name="userId" required value={userId} onChange={(e)=>setUserId(e.target.value)}>
                            <option value="">Select</option>
                            {
                                user.length>= 0 ? (
                                    user.map((u)=>(
                                        <option key={u.user_id} value={u.user_id}>{u.name}</option>
                                    ))
                                ):(
                                    <option disabled>No user Avaible</option>
                                )}
                        </select>
                    </div>

                     <div className="form-group">
                        <label htmlFor="product" >Product</label>
                        <select id="productId" name="productId" required value={productId} onChange={(e)=>setProductId(e.target.value)}>
                            <option value="">Select</option>
                            {
                                product.length>= 0 ? (
                                    product.map((p)=>(
                                        <option key={p.product_id} value={p.product_id}>{p.name}</option>
                                    ))
                                ):(
                                    <option disabled>No Product Avaible</option>
                                )}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="quantity">Quantity</label>
                        <input type="number" name="quantity" required placeholder="Enter..." value={quantity} onChange={(e)=>setQuantity(e.target.value)} />
                    </div>

                    <br/>
                    <button type="submit" className="btn3">Add</button>

                </form>

            </div>
        </div>
    )
}
export default AddCart;