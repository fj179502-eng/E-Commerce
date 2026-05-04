import React,{useState,useContext} from "react";
import {AuthContext} from "../auth/AuthContext";
import "./style/style.css";
import { useNavigate,Link } from 'react-router-dom';

const Login=()=>{
const[email,setEmail]=useState("");
const[password,setPassword]=useState("");
const[loading,setLoading]=useState(true);
const[error,setError]=useState(null);
const{login}=useContext(AuthContext);
const navigate=useNavigate();

const onSubmitForm=async(e)=>{
    e.preventDefault();
    setLoading(true);
    setError(null);
    try{
        const body={email,password};
        const result=await fetch(`http://localhost:5000/api/login`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(body)
        })
        const data=await result.json();
        if(result.ok){
            localStorage.setItem("token",data.token);
            const userData={
                user_id:data.user_id,
                name:data.name,
                email:data.email,
                role:data.role,
                password:data.password
            };
            localStorage.setItem("user",JSON.stringify(userData));
            login(userData);
            navigate("/dashboard");
        }
        else{
            setError(data||"Login Faild.Please try again");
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

    return(
        <div className="container">
            <div className="home">
                {error && <div className="login-error">{error}</div>}

                <h3 className="title">Login System</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label htmlFor="email">Email *</label>
                        <input type="email" name="email" required placeholder="Eg.abc@gmail.com" value={email} onChange={(e)=>setEmail(e.target.value)}  />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password *</label>
                        <input type="password" name="password" required placeholder="Enter..." value={password} onChange={(e)=>setPassword(e.target.value)}  />
                    </div>
                    <br/>
                    
                    <div>
                        <button type="Submit" className="btn3" >Login</button>
                    </div>

                     <div align="center">
                        <Link to="#" className="btn1">Forget Password</Link>
                    </div>
                    <br/>

                    <div>
                        <Link to="/Register" className="btn2">Registration</Link>
                    </div>
                    <p><br /></p>

                </form>
            </div>
        </div>
    )
}
export default Login