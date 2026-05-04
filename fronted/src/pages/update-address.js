import React, { useState,useEffect } from "react";
import "./style/style.css";
import { useNavigate,useParams } from 'react-router-dom';
const UpdateAddress=()=>{
    const{id}=useParams();
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const[user,setUser]=useState([]);
    const navigate=useNavigate();
    const [formData,setFormData]=useState({user_id:"",full_name:"",phone:"",city:"",address:""});

    useEffect(()=>{
        const fetchAddress=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/address/${id}`,{
                    method:"GET",
                    headers:{Authorization:`Bearer ${token}`}
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch Address");
                }
                setFormData({
                    user_id:data.user_id||"",
                    full_name:data.full_name||"",
                    phone:data.phone||"",
                    city:data.city||"",
                    address:data.address||"",
                })
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
        }
        fetchAddress();
    },[id]);

    const handleEdtChange=async(e)=>{
        const{name,value}=e.target;
        setFormData(prev=>({...prev,[name]:value}));
    }
    const handleUpdate = async (e) => {
    e.preventDefault();
    try {
        const token = localStorage.getItem("token");

        const result = await fetch(`http://localhost:5000/api/address/${id}`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData),
        });

        const data = await result.json();

        if (!result.ok) {
            throw new Error(data.message || "Address update failed");
        }

        alert("Address updated successfully");
        navigate("/view-address");

    } catch (err) {
        console.error(err);
        setError(err.message);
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
                finally{
                    setLoading(false);
                }
            }
            fetchUser();
        });



      return (
        <div className="container">
           <div className="home">
               {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>{error}
                    </div>
                )}

                <h3 className="title">Update Address</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group">
                        <label htmlFor="user">User</label>
                        <select id="user_id" name="user_id" required value={formData.user_id} onChange={handleEdtChange}>
                            <option value="">Select</option>
                            {
                                user.length>0 ? (
                                    user.map((u)=>(
                                        <option key={u.user_id} value={u.user_id}>{u.name}</option>
                                    ))
                                ):(
                                    <option disabled>No user aviable</option>
                                )
                            }
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="fullname">Full Name</label>
                        <input type="text" name="fullName" required  placeholder="Enter..." value={formData.full_name} onChange={handleEdtChange} />
                    </div>

                     <div className="form-group">
                        <label className="phone">Mobile Number</label>
                        <input type="text" name="phone" required  placeholder="Enter..." value={formData.phone} onChange={handleEdtChange} />
                    </div>

                     <div className="form-group">
                        <label className="city">City</label>
                        <input type="text" name="city" required  placeholder="Enter..." value={formData.city} onChange={handleEdtChange} />
                    </div>

                     <div className="form-group">
                        <label className="address">Address</label>
                        <textarea name="address" required  placeholder="Enter..." value={formData.address} onChange={handleEdtChange} />
                    </div>

                    <br/>
                    <button type="submit" className="btn2" >Update</button>


                </form>

           </div>
        </div>
    )
}
export default UpdateAddress