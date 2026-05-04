import pool from "../config/db.js";

export const addOrderItem=async(req,res)=>{
    try{
        const {order_id,product_id,quantity,price}=req.body;
        if(!order_id || !product_id || !quantity || !price){
            return res.status(400).json({message:"All fileds are required"});
        }
        const result=await pool.query(`INSERT INTO order_items(order_id,product_id,quantity,price)VALUES($1,$2,$3,$4)RETURNING *`,[order_id,product_id,quantity,price]);
        return res.status(200).json({message:"Order Item add successfully",data:result.rows[0]}); 
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"});
    }

}

export const getAllOrderItem=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT * FROM order_items`);
        return res.status(200).json(result.rows);
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getOrderItem=async(req,res)=>{
    try{
        const{id}=req.params;
        const result=await pool.query(`SELECT * FROM order_items WHERE item_id=$1`,[id]);
        if(result.rows.length==0){
            return res.status(401).json("Database Erorr");
        }
        return res.status(200).json(result.rows[0]);
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const updateOrderItem=async(req,res)=>{
    try{
        const{id}=req.params;
        const {order_id,product_id,quantity,price}=req.body;
        if(!order_id || !product_id || !quantity || !price){
            return res.status(400).json("All fileds are required");
        }
        const result=await pool.query(`UPDATE order_items SET order_id=$1,product_id=$2,quantity=$3,price=$4 WHERE item_id=$5 RETURNING *`,[order_id,product_id,quantity,price,id]);
       if (result.rowCount === 0) {
        return res.status(404).json({ message: "Data not found" });
    }
        return res.status(200).json({message:"Order Item update successfully",data:result.rows[0]}); 
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }

}

export const deleteOrderItem = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query( `DELETE FROM order_items WHERE item_id=$1`, [id]);
        if (result.rowCount === 0) {
            return res.status(404).json({ message: "Data not found" });
        }
        return res.status(200).json({
            message: "Order item deleted successfully"
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};