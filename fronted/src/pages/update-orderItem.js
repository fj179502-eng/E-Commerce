import React,{useState,useEffect} from "react";
import "./style/style.css";
import { useNavigate,useParams, useViewTransitionState} from 'react-router-dom';
const UpdateOrderItem=()=>{
    const{id}=useParams();
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const[order,setOrder]=useState([]);
    const[product,setProduct]=useState([]);
    const navigate=useNavigate();

    const[formData,setFormData]=useState({order_id:"",product_id:"",quantity:"",price:""});

    useEffect(()=>{
        const fetchOrderItem=async()=>{
            try{
                const token=localStorage.getItem("token");
                const reuslt=await fetch(`http://localhost:5000/api/item/${id}`,{
                    method:"GET",
                    headers:{Authorization:`Bearer ${token}`}
                })
                const data=await reuslt.json();
                if(!reuslt.ok){
                    throw new Error(data.message||"Faild to fetch order item data");
                }
                setFormData({
                    order_id:data.order_id||"",
                    product_id:data.product_id||"",
                    quantity:data.quantity||"",
                    price:data.price||"",
                })
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchOrderItem();
    },[id]);

    const handleEditChange=async(e)=>{
        const {name,value}=e.target;
        setFormData(prev=>({...prev,[name]:value}));
    }

    const handleUpdate=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:5000/api/item/${id}`,{
                method:"PUT",
                headers: {"Content-Type": "application/json",Authorization: `Bearer ${token}`},
                body:JSON.stringify(formData)
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"order item update faild");
            }
            alert("Order Item update sucessfully");
            navigate("/view-orderItem");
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
                 const fetchOrder=async()=>{
                     try{
                         const token=localStorage.getItem("token");
                         const result=await fetch(`http://localhost:5000/api/order`,{
                             headers:{Authorization:`Bearer ${token}`},
                         })
                         const data= await result.json();
                         if(!result.ok){
                             throw new Error(data.message||"faild to fetch order");
                         }
                         if(Array.isArray(data)){
                             setOrder(data);
                         }
                         else if(Array.isArray(data.data)){
                             setOrder(data.data);
                         }
                         else{
                             setOrder([]);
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
                 fetchOrder();
             },[]);
         
               useEffect(()=>{
                 const fetchProduct=async()=>{
                     try{
                         const token=localStorage.getItem("token");
                         const result=await fetch(`http://localhost:5000/api/product`,{
                             headers:{Authorization:`Bearer ${token}`},
                         })
                         const data= await result.json();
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
                         setError(err.message);
                     }
                     finally{
                         setLoading(false);
                     }
                 }
                 fetchProduct();
             },[]);

 return(
        <div className="container">
                <div className="home">
                    {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>{error}
                    </div>
                )}
                    <h3 className="title">Update Order Item</h3>
                    <form onSubmit={handleUpdate}>
                        <div className="form-group">
                            <label htmlFor="order">Order</label>
                            <select id="order_id" name="order_id" required value={formData.order_id} onChange={handleEditChange}>
                                <option value="">Select</option>
                                {order.length>0 ? (
                                    order.map((o)=>(
                                        <option key={o.order_id} value={o.order_id}>{o.status}</option>
                                    ))
                                ):(
                                    <option disabled>No order Avaible</option>
                                )} 

                            </select>
                        </div>

                         <div className="form-group">
                            <label htmlFor="product">Product</label>
                            <select id="product_id" name="product_id" required value={formData.product_id} onChange={handleEditChange}>
                                <option value="">Select</option>
                                {product.length>0 ? (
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
                            <input type="number" id="quantity" name="quantity" required value={formData.quantity} onChange={handleEditChange} placeholder="Enter..." />
                        </div>

                        <div className="form-group">
                            <label htmlFor="price">Price</label>
                            <input type="number" id="price" name="price" required value={formData.price} onChange={handleEditChange} placeholder="Enter..." />
                        </div>
                        <br/>

                        <button type="submit" className="btn2">Update</button>

                    </form>
                </div>

        </div>
    )
}
export default UpdateOrderItem;