import React,{useEffect, useState,useeffect} from"react";
import "./style/style.css";
import {Link} from "react-router-dom";
const ViewReview=()=>{
    const [review,setReview]=useState([]);
    const[user,setUser]=useState([]);
    const[product,setProduct]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);

    useEffect(()=>{
        const fetchReview=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/review`,{
                    method:"GET",
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json("");
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch review");
                }
                if(Array.isArray(data)){
                    setReview(data);
                }
                else if(Array.isArray(data.data)){
                    setReview(data.data);
                }
                else{
                    setReview([]);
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
        fetchReview();
    },[]);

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

      const deleteReview = async (id) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;

    try {
        const token = localStorage.getItem("token");
        const result = await fetch(`http://localhost:5000/api/review/${id}`, {
            method: "DELETE",
            headers: {Authorization: `Bearer ${token}` }
        });

        const data = await result.json();
        if (!result.ok) {
            throw new Error(data.message || "Delete failed");
        }
        setReview((prev) =>
            prev.filter((r) => String(r.review_id) !== String(id))
        );

    } catch (err) {
        console.error(err);
        setError(err.message);
    }
};



    return (
        <div className="container">
            <div className="home1">
                {error && <div className="alert alert-danger">{error}</div>}
                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>User</th>
                            <th>Product</th>
                            <th>Rating</th>
                            <th>Comment</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            review.length==0 ? (
                                <tr>
                                    <td colSpan="7" align="center">Data is not found</td>
                                </tr>
                            ):(
                                review.map((r,index)=>{
                                    return(
                                        <tr key={r.review_id}>
                                            <td>{index+1}</td>
                                            <td>
                                                {
                                                    user.find(u=>String(u.user_id)===String(r.user_id))?.name||"N/A"
                                                }
                                            </td>

                                             <td>
                                                {
                                                    product.find(p=>String(p.product_id)===String(r.product_id))?.name||"N/A"
                                                }
                                            </td>
                                            <td>{r.rating}</td>
                                            <td>{r.comment}</td>
                                            <td>
                                                <Link to={`/update-review/${r.review_id}`} className="btn btn-success" >Edit</Link>&nbsp;
                                                <button onClick={()=>deleteReview(r.review_id)} className="btn btn-danger">Delete</button>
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
export default ViewReview;