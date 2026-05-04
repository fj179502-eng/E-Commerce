import React,{useState,useEffect} from "react"
import "./style/style.css";
import {Link} from "react-router-dom"; 
const ViewOrderItem=()=>{
    const[orderItem,setOrderItem]=useState([]);
    const[product,setProduct]=useState([]);
    const[order,setOrder]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);

    useEffect(()=>{
        const fetchOrderItem=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/item`,{
                    method:"GET",
                    headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`}
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch Order item");
                }
                if(Array.isArray(data)){
                    setOrderItem(data);
                }
                else if(Array.isArray(data.data)){
                    setOrderItem(data.data);
                }
                else{
                    setOrderItem([]);
                }
            }
            catch(err){
                console.error(err);
                setError(err.message)
            }
            finally{
                setLoading(false);
            }
        }
        fetchOrderItem();
    },[]);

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

           const deleteOrderItem = async (id) => {
    if (!window.confirm("Are you sure you want to delete this order item?")) return;

    try {
        const token = localStorage.getItem("token");

        const result = await fetch(`http://localhost:5000/api/item/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const text = await result.text();
        const data = text ? JSON.parse(text) : {};

        if (!result.ok) {
            throw new Error(data.message || "Order item delete failed");
        }

       
      setOrderItem(prev =>prev.filter(i => String(i.item_id) !== String(id)));

    } catch (err) {
        console.error(err);
        setError(err.message);
    }
};


    return(
        <div className="container">
            <div className="home1">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title">View Order Item</h3>

                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Order</th>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orderItem.length==0 ? (
                            <tr>
                                <td colSpan="7" align="center">data not found</td>
                            </tr>
                        ):(
                            orderItem.map((i,index)=>{
                                return(
                                    <tr key={i.item_id}>
                                        <td>{index+1}</td>
                                        <td>
                                            {
                                                order.find(o=>String(o.order_id)===String(i.order_id))?.status ||"N/A"
                                            }
                                        </td>

                                         <td>
                                            {
                                                product.find(p=>String(p.product_id)===String(i.product_id))?.name ||"N/A"
                                            }
                                        </td>
                                        <td>{i.quantity}</td>
                                        <td>{i.price}</td>
                                        <td>
                                            <Link to={`/update-orderItem/${i.item_id}`} className="btn btn-success" >Edit</Link>&nbsp;
                                            <button onClick={()=>deleteOrderItem(i.item_id)}  className="btn btn-danger">Delete</button>
                                        </td>

                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                </table>

            </div>
        </div>
    )
}
export default ViewOrderItem;