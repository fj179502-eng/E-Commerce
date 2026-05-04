import React,{useState,useEffect} from "react";
import "./style/style.css";
import { useNavigate } from 'react-router-dom';
const AddOrderItem=()=>{
    const[orderId,setOrderId]=useState("");
    const[productId,setProductId]=useState("");
    const[quantity,setQuantity]=useState("");
    const[price,setPrice]=useState("");
    const[order,setOrder]=useState([]);
    const[product,setProduct]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const navigate=useNavigate();

    const onSubmitForm=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const body={  order_id: orderId,product_id: productId,quantity: quantity,price: price};
           const result = await fetch(`http://localhost:5000/api/item`, {
            method: "POST",
            headers: {"Content-Type": "application/json", Authorization: `Bearer ${token}`},
            body: JSON.stringify(body),
        });
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"Faild to fetch order item");
            }
             console.log("Order Item Added:", data);
            navigate("/view-orderitem");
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
    },[])

    return(
        <div className="container">
                <div className="home">
                    {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>{error}
                    </div>
                )}
                    <h3 className="title">Add Order Item</h3>
                    <form onSubmit={onSubmitForm}>
                        <div className="form-group">
                            <label htmlFor="order">Order</label>
                            <select id="orderId" name="orderid" required value={orderId} onChange={(e)=>setOrderId(e.target.value)}>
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
                            <select id="productId" name="productid" required value={productId} onChange={(e)=>setProductId(e.target.value)}>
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
                            <input type="number" id="quantity" name="quantity" required value={quantity} onChange={(e)=>setQuantity(e.target.value)} placeholder="Enter..." />
                        </div>

                        <div className="form-group">
                            <label htmlFor="price">Price</label>
                            <input type="number" id="price" name="price" required value={price} onChange={(e)=>setPrice(e.target.value)} placeholder="Enter..." />
                        </div>
                        <br/>

                        <button type="submit" className="btn3">Add</button>

                    </form>
                </div>

        </div>
    )
}
export default AddOrderItem;