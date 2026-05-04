import { useState,useEffect } from 'react';
import { useNavigate,useParams } from 'react-router-dom';
import "./style/style.css";

const UpdateOrder=()=>{
    const{id}=useParams();
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const[user,setUser]=useState([]);
    const[address,setAddress]=useState([]);
    const navigate=useNavigate();
     const[formData,setFormData]=useState({user_id:"",total:"",address_id:"",payment_method:"",status:""});

    useEffect(()=>{
        const fetchOrder=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/order/${id}`,{
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch order");
                }
              setFormData({
                user_id:data.user_id||"",
                total:data.total||"",
                address_id:data.address_id||"",
                payment_method:data.payment_method||"",
                status:data.status||"",
            })
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
        }
        fetchOrder();
    },[id]);
    
    const handleEditChnage=async(e)=>{
        const{name,value}=e.target;
        setFormData(prev=>({...prev,[name]:value}));
    }

    const updateHandle=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:5000/api/order/${id}`,{
                method:"PUT",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body: JSON.stringify(formData)
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"order update faild");
            }
            alert("order update successfully");
            navigate("/view-order");
        }
        catch(err){
            console.error(err);
            setError(err.message);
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
                console.error(err)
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



   return(
        <div className="container">
           <div className="home">
              {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>{error}
                    </div>
                )}

                <h3 className="title">Update Order</h3>
                <form onSubmit={updateHandle}>
                    <div className="form-group">
                        <label htmlFor="userId">User</label>
                       <select id="userId" name="user_id"value={formData.user_id} onChange={handleEditChnage} required >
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
                        <input type="number" id="total" name="total" required placeholder="Enter..." value={formData.total} onChange={handleEditChnage} />
                    </div>

                    
                     <div className="form-group">
                        <label htmlFor="addressId">Address</label>
                        <select id="addressId" name="addressId" required value={formData.address_id} onChange={handleEditChnage} >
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
                        <input type="text" id="paymentMethod" name="paymentMethod" required placeholder="Enter..." value={formData.payment_method} onChange={handleEditChnage} />
                    </div>

                     <div className="form-group">
                        <label htmlFor="status">Status</label>
                        <input type="text" id="status" name="status" required placeholder="Enter..." value={formData.status} onChange={handleEditChnage} />
                    </div>
                    <br/>
                    <button type="submit" className="btn2" >Update</button>

                </form>

           </div>
        </div>
    )
}
export default UpdateOrder