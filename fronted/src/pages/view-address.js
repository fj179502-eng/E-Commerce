import React,{useState,useEffect} from "react";
import "./style/style.css";
import {Link} from "react-router-dom";
const ViewAddress=()=>{
    const[address,setAddress]=useState([]);
    const[user,setUser]=useState([]);
    const[lading,setLoading]=useState(true);
    const[error,setError]=useState(null);

    useEffect(()=>{
        const fetchAddress=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/address`,{
                    method:"GET",
                    headers:{Authorization:`Bearer ${token}`}
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Fild to fetch address")
                }
                if(Array.isArray(data)){
                    setAddress(data);
                }
                else if(Array.isArray(data.data)){
                    setAddress(data.data);
                }
                else{
                    setAddress([]);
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
        fetchAddress();
    });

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

    const deleteAddress=async(id)=>{
        if(!window.confirm("Are you sure you went to delte the address")) return;

        try{
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:5000/api/address/${id}`,{
                method:"DELETE",
                headers:{Authorization:`Bearer ${token}`}
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"address delete faild");
            }
             setAddress(prev =>prev.filter(a => String(a.address_id) !== String(id)));
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
    }

    return (
        <div className="container">
            <div className="home1">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title">View Address</h3>

                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>User</th>
                            <th>Full Name</th>
                            <th>Mobile No</th>
                            <th>City</th>
                            <th>Address</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {address.length==0 ? (
                            <tr>
                                <td colSpan="7" align="cnter">Data is not found</td>
                            </tr>
                        ):(
                            address.map((a,index)=>{
                                return(
                                    <tr key={a.address_id}>
                                        <td>{index+1}</td>
                                        <td>
                                            {
                                             user.find(u=>String(a.user_id)===String(u.user_id))?.name||"N/A"
                                            }
                                        </td>
                                        <td>{a.full_name}</td>
                                        <td>{a.phone}</td>
                                        <td>{a.city}</td>
                                        <td>{a.address}</td>
                                        <td>
                                            <Link to={`/update-address/${a.address_id}`} className="btn btn-success">Edit</Link> &nbsp;
                                            <button onClick={()=>deleteAddress(a.address_id)} className="btn btn-danger">Delete</button>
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
export default ViewAddress