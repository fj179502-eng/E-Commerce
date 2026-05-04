import React,{useState,useEffect} from "react";
import "./style/style.css";
import {useNavigate} from "react-router-dom";
const AddReview=()=>{
    const[userId,setUserId]=useState("");
    const[user,setUser]=useState([]);
    const[productId,setProductId]=useState("");
    const[product,setProduct]=useState([]);
    const[rate,setRate]=useState("");
    const[comment,setComment]=useState("");
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const navigate =useNavigate();
    
    const onSumbitForm=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const body={user_id:userId,product_id:productId,rating:rate,comment:comment};
            const result=await fetch(`http://localhost:5000/api/review`,{
                method:"POST",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(body),
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"Faild to fetch review");
            }
            console.log("Add review",data);
            navigate("/view-review");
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
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message|| "Faild to fetch user");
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
                setError(err.message);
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
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message|| "Faild to fetch product");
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
                setError(err.message);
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
                <h3>Add Review</h3>
                <form onSubmit={onSumbitForm}>
                    <div className="form-group">
                        <label htmlFor="user">User</label>
                        <select id="userId" name="userId" value={userId} onChange={(e)=>setUserId(e.target.value)}>
                            <option value="">Select</option>
                            {
                                user.length>0 ? (
                                    user.map((u)=>(
                                        <option key={u.user_id} value={u.user_id}>{u.name}</option>
                                    ))
                                ):(
                                    <option disabled>User not found</option>
                                )
                            }
                        </select>
                    </div>

                     <div className="form-group">
                        <label htmlFor="product">Product</label>
                        <select id="productId" name="productId" value={productId} onChange={(e)=>setProductId(e.target.value)}>
                            <option value="">Select</option>
                            {
                                product.length>0 ? (
                                    product.map((p)=>(
                                        <option key={p.product_id} value={p.product_id}>{p.name}</option>
                                    ))
                                ):(
                                    <option disabled>Product is not found</option>
                                )
                            }
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="rating">Rating</label>
                        <input type="number" name="rate" require placeholder="Enter..." value={rate} onChange={(e)=>setRate(e.target.value)} />
                    </div>

                     <div className="form-group">
                        <label htmlFor="comment">Comment</label>
                        <textarea  name="comment" require placeholder="Enter..." value={comment} onChange={(e)=>setComment(e.target.value)}></textarea>
                    </div>
                    <br/>

                    <button type="submit" className="btn3" >Add</button>

                </form>
            </div>
        </div>
    )
}
export default AddReview;