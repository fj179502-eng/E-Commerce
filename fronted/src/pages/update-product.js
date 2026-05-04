import React,{useState,useEffect} from "react";
import "./style/style.css";
import { useNavigate,useParams} from "react-router-dom";
const UpdateProduct = () => {
    const{id}=useParams();
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const navigate=useNavigate();
    const [image, setImage] = useState(null);
    const[formData,setFormData]=useState({name:"",description:"",price:"",image:"",category:"",brand:"",stock:""});

    useEffect(()=>{
        const fetchProduct=async()=>{

            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/product/${id}`,{
                    method:"GET",
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch product data");
                }
                setFormData({
                    name:data.name||"",
                    description: data.description || "",
                    price:data.price||"",
                    image:data.image||"",
                    category:data.category||"",
                    brand:data.brand||"",
                    stock:data.stock||"",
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
        fetchProduct();
    },[id]);

    const handelEditChange=async(e)=>{
        const{name,value}=e.target;
        setFormData(prev=>({...prev,[name]:value}));
    }

    const handleUpdate=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");

        const formDataToSend = new FormData();
        formDataToSend.append("name", formData.name);
        formDataToSend.append("description", formData.description);
        formDataToSend.append("price", formData.price);
        formDataToSend.append("category", formData.category);
        formDataToSend.append("brand", formData.brand);
        formDataToSend.append("stock", formData.stock);
        if (image) {
            formDataToSend.append("image", image);
        }
            const result=await fetch(`http://localhost:5000/api/product/${id}`,{
                method:"PUT",
                headers:{Authorization:`Bearer ${token}`},
                body:formDataToSend
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"product update faild");
            }
            alert("Product update successfully");
            navigate("/view-product");
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
        finally{
            setLoading(false);
        }

    }


    return (
        <div className="container">
            <div className="home">
                {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>{error}
                    </div>
                )}
                <h3 className="title">Update Product</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group">
                        <label htmlFor="name">Product Name</label>
                        <input type="text" name="name" required placeholder="Entre..." value={formData.name} onChange={handelEditChange} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea name="description" required placeholder="Entre..." value={formData.description} onChange={handelEditChange}></textarea>
                    </div>

                    <div className="form-group">
                        <label htmlFor="price">Price</label>
                        <input type="text" name="price" required placeholder="Entre..." value={formData.price} onChange={handelEditChange} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="image">Image (optional)</label>
                        {formData.image && (
                             <div>
                                 <img src={`http://localhost:5000/uploads/${formData.image}`} width="80" alt="product"/>
                            </div>
                        )}
                        <input type="file"  name="image" onChange={(e) => setImage(e.target.files[0])}/>
                    </div>

                       <div className="form-group">
                        <label htmlFor="category">Category</label>
                        <input type="text" name="category" required placeholder="Entre..." value={formData.category} onChange={handelEditChange} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="brand">Brand</label>
                        <input type="text" name="brand" required placeholder="Entre..." value={formData.brand} onChange={handelEditChange} />
                    </div>  


                    <div className="form-group">
                        <label htmlFor="stock">Stock</label>
                        <input type="text" name="stock" required placeholder="Entre..." value={formData.stock} onChange={handelEditChange} />
                    </div>
                    <br />
                    <button type="submit" className="btn2">Update</button>
                    <p><br /></p>

                </form>

            </div>
        </div>
    )
}
export default UpdateProduct;