import React,{useState,useEffect} from "react";
import "./style/style.css";
import { useNavigate } from 'react-router-dom';
const AddAddress=()=>{
    const[userId,setUserId]=useState("");
    const[user,setUser]=useState([]);
    const[fullName,setFullName]=useState("");
    const[phone,setPhone]=useState("");
    const[city,setCity]=useState("");
    const[address,setAddress]=useState("");
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const navigate=useNavigate();

    const onSubmitForm=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const body={user_id:userId,full_name:fullName,phone:phone,city:city,address:address};
            const result=await fetch(`http://localhost:5000/api/address`,{
                method:"POST",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(body)
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"faild to fetch address data");
            } 
            console.log("Add Address",data);
            navigate("/view-address");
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
                console.error(err);
                setError(err.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchUser();
    })

    

    return (
        <div className="container">
           <div className="home">
               {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>{error}
                    </div>
                )}

                <h3 className="title">Add Address</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label htmlFor="user">User</label>
                        <select id="userId" name="userId" required value={userId} onChange={(e)=>setUserId(e.target.value)}>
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
                        <input type="text" name="fullName" required  placeholder="Enter..." value={fullName} onChange={(e)=>setFullName(e.target.value)} />
                    </div>

                     <div className="form-group">
                        <label className="phone">Mobile Number</label>
                        <input type="text" name="phone" required  placeholder="Enter..." value={phone} onChange={(e)=>setPhone(e.target.value)} />
                    </div>

                     <div className="form-group">
                        <label className="city">City</label>
                        <input type="text" name="city" required  placeholder="Enter..." value={city} onChange={(e)=>setCity(e.target.value)} />
                    </div>

                     <div className="form-group">
                        <label className="address">Address</label>
                        <textarea name="address" required  placeholder="Enter..." value={address} onChange={(e)=>setAddress(e.target.value)} />
                    </div>

                    <br/>
                    <button type="submit" className="btn3" >Add</button>


                </form>

           </div>
        </div>
    )
}
export default AddAddress