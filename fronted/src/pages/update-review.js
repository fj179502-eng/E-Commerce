import React,{useState,useEffect} from "react";
import { useNavigate ,useParams} from 'react-router-dom';
import "./style/style.css";
const UpdateReview=()=>{
    const {id}=useParams();
    const[product,setProduct]=useState([]);
    const[user,setUser]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const navigate=useNavigate();
    const [formData,setFormdata]=useState({user_id:"",product_id:"",rating:"",comment:""}); 
    
    useEffect(()=>{
        const fetchReview=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/review/${id}`,{
                    // method:"GET",
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch review");
                }
                setFormdata({
                    user_id:data.user_id||"",
                    product_id:data.product_id||"",
                    rating:data.rating||"",
                    comment:data.comment||""
                })
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
        }
        fetchReview();
    },[id]);

    const hanldeEditChange=async(e)=>{
        const{name,value}=e.target;
        setFormdata(prev=>({...prev,[name]:value}));
    }
    const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
        const token = localStorage.getItem("token");

        const result = await fetch(`http://localhost:5000/api/review/${id}`, {
            method: "PUT", // ✅ FIXED
            headers: {"Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(formData)
        });

        const data = await result.json();

        if (!result.ok) {
            throw new Error(data.message || "Review update failed");
        }

        alert("Review updated successfully");
        navigate("/view-review");

    } catch (err) {
        console.error(err);
        setError(err.message);
    } finally {
        setLoading(false);
    }
};

    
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
                <h3>Update Review</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group">
                        <label htmlFor="user">User</label>
                        <select id="user_id" name="user_id" value={formData.user_id} onChange={hanldeEditChange}>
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
                        <select id="product_id" name="product_id" value={formData.product_id} onChange={hanldeEditChange}>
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
                        <input type="number" name="rate" require placeholder="Enter..." value={formData.rating} onChange={hanldeEditChange} />
                    </div>

                     <div className="form-group">
                        <label htmlFor="comment">Comment</label>
                        <textarea  name="comment" require placeholder="Enter..." value={formData.comment} onChange={hanldeEditChange}></textarea>
                    </div>
                    <br/>

                    <button type="submit" className="btn2" >Update</button>

                </form>
            </div>
        </div>
    )
}
export default UpdateReview;