import React,{useState,useEffect} from "react";
import "./style/style.css";
import { useNavigate } from 'react-router-dom';

const AddOrder=()=>{
    const[userId,setUserId]=useState("");
    const[user,setUser]=useState([]);
    const[total,setTotal]=useState("");
    const[addressId,setAddressId]=useState("");
    const[address,setAddress]=useState([]);
    const[paymentMethod,setPaymentMethod]=useState("");
    const[status,setStatus]=useState("");
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);

    const navigate=useNavigate();

const onSubmitForm = async (e) => {
    e.preventDefault(); 

    setLoading(true);
    setError(null);

    try {
        const token = localStorage.getItem("token");

        const body = {
            user_id: userId,
            total: total,
            address_id: addressId,
            payment_method: paymentMethod,
            status: status
        };

        const result = await fetch(`http://localhost:5000/api/order`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(body),
        });

        const data = await result.json();

        if (!result.ok) {
            throw new Error(data.message || "Failed to add order");
        }

        console.log("Order Added:", data);

        navigate("/view-order"); 

    } catch (err) {
        console.error(err);
        setError(err.message);
    } finally {
        setLoading(false);
    }
};

     useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/user`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch User");
                }
               if (Array.isArray(data)) {
                setUser(data);
            }
            else if (Array.isArray(data.data)) {
                setUser(data.data)
            }
            else {
                setUser([]);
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
        fetchUser();
    }, []);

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
    

    return(
        <div className="container">
           <div className="home">
              {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>{error}
                    </div>
                )}

                <h3 className="title">Add Order</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label htmlFor="userId">User</label>
                        <select id="userId" name="userId" required value={userId} onChange={(e)=>setUserId(e.target.value)} >
                            <option value="">Select</option>
                            {user.length>0 ? (
                                user.map((u)=>(
                                    <option key={u.user_id} value={u.user_id}>{u.name}</option>
                                ))
                            ):(
                                <option disabled>User not found</option>
                            )}

                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="total">Total</label>
                        <input type="number" id="total" name="total" required placeholder="Enter..." value={total} onChange={(e)=>setTotal(e.target.value)} />
                    </div>

                     <div className="form-group">
                        <label htmlFor="addressId">Address</label>
                        <select id="addressId" name="addressId" required value={addressId} onChange={(e)=>setAddressId(e.target.value)} >
                            <option value="">Select</option>
                            {address.length>0 ? (
                                address.map((a)=>(
                                    <option key={a.address_id} value={a.address_id}>{a.address}</option>
                                ))
                            ):(
                                <option disabled>Address not found</option>
                            )}

                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="paymentMethod">Payment Method</label>
                        <input type="text" id="paymentMethod" name="paymentMethod" required placeholder="Enter..." value={paymentMethod} onChange={(e)=>setPaymentMethod(e.target.value)} />
                    </div>

                     <div className="form-group">
                        <label htmlFor="status">Status</label>
                        <input type="text" id="status" name="status" required placeholder="Enter..." value={status} onChange={(e)=>setStatus(e.target.value)} />
                    </div>
                    <br/>
                    <button type="submit" className="btn3" >Add</button>

                </form>

           </div>
        </div>
    )
}
export default AddOrder