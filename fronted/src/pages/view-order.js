import React,{useState,useEffect} from "react";
import {Link} from "react-router-dom";
import "./style/style.css";
const ViewOrder=()=>{
    const[order,setOrder]=useState([]);
    const[user,setUser]=useState([]);
    const[address,setAddress]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);

    useEffect(()=>{
        setLoading(true);
        setError(null);
        const fetchOrder=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/order`,{
                    method:"GET",
                    headers:{Authorization:`Bearer ${token}`}
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"faild to fetch order");
                }
                if(Array.isArray(data)){
                    setOrder(data);
                }
                else if(Array.isArray(data.data)){
                    setOrder(data);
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
        const fetchUser=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/user`,{
                    headers:{Authorization:`Bearer ${token}`}
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch user");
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
        }
        fetchUser();
    },[]);

      useEffect(() => {
            const fetchAddress= async () => {
                try {
                    const token = localStorage.getItem("token");
                    const result = await fetch(`http://localhost:5000/api/address`, {
                        headers: { Authorization: `Bearer ${token}` },
                    })
                    const data = await result.json();
                    if (!result.ok) {
                        throw new Error(data.message || "Faild to fetch address");
                    }
                   if (Array.isArray(data)) {
                    setAddress(data);
                }
                else if (Array.isArray(data.data)) {
                    setAddress(data.data)
                }
                else {
                    setAddress([]);
                }
                }
                catch (err) {
                    console.error(err);
                    setError(err.message);
                }
                finally {
                    setLoading(false);
                }
            }
            fetchAddress();
        }, []);

    const deleteOrder = async (id) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;

    try {
        const token = localStorage.getItem("token");

        const result = await fetch(`http://localhost:5000/api/order/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const text = await result.text();
        const data = text ? JSON.parse(text) : {};

        if (!result.ok) {
            throw new Error(data.message || "Order delete failed");
        }

       
        setOrder(prev => prev.filter(o => o.order_id !== id));

    } catch (err) {
        console.error(err);
        setError(err.message);
    }
};

    return(
        <div className="container">
            <div className="home1">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title">View Order</h3>
                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>User</th>
                            <th>Total</th>
                            <th>Address</th>
                            <th>Patment Method</th>
                            <th>status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {order.length==0 ? (
                            <tr>
                                <td colSpan="7" align="center">Data not found</td>
                            </tr>
                        ):(
                            order.map((o,index)=>{
                                return(
                                    <tr key={o.order_id}>
                                        <td>{index+1}</td>
                                        <td>
                                            {
                                                user.find(u => String(u.user_id) === String(o.user_id))?.name || "N/A"
                                            }
                                        </td>
                                        <td>{o.total}</td>
                                         <td>
                                            {
                                                address.find(a => String(a.address_id) === String(o.address_id))?.address || "N/A"
                                            }
                                        </td>
                                        <td>{o.payment_method}</td>
                                        <td>{o.status}</td>
                                        <td>
                                            <Link to={`/update-order/${o.order_id}`} className="btn btn-success">Edit</Link>&nbsp;
                                            <button onClick={()=>deleteOrder(o.order_id)}  className="btn btn-danger" >Delete</button>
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
export default ViewOrder