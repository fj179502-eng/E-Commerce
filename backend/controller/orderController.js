import pool from "../config/db.js";

export const addOrder=async(req,res)=>{
    try{
        const {user_id,total,address_id,payment_method ,status}=req.body;
        if(!user_id || !total || !address_id || !payment_method || !status){
            return res.status(400).json("All Fields are required");
        }
        const result=await pool.query(`INSERT INTO orders(user_id,total,address_id,payment_method,status)VALUES($1,$2,$3,$4,$5)RETURNING *`,[user_id,total,address_id,payment_method,status]);
        return res.status(200).json({message:"order add sucessfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json("database Error");
    }
}

export const getAllOrder=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT * FROM orders`);
        return res.status(200).json(result.rows);
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}


export const getOrder=async(req,res)=>{
    try{
        const {id}=req.params;
        const result=await pool.query(`SELECT * FROM orders WHERE order_id=$1`,[id]);
        if(result.rows.length==0){
            return res.status(401).json("Data not found");
        }
        return res.status(200).json(result.rows[0]);
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const updateOrder=async(req,res)=>{
    try{
        const{id}=req.params;
        const {user_id,total,address_id,payment_method ,status}=req.body;
        if(!user_id || !total || !address_id || !payment_method || !status){
            return res.status(400).status("All Fields are required");
        }
        const result=await pool.query(`UPDATE orders SET user_id=$1,total=$2,address_id=$3,payment_method=$4,status=$5 WHERE order_id=$6  RETURNING *`,[user_id,total,address_id,payment_method ,status,id]);
        if(result.rows.length==0){
            return res.status(401).json("Data not found");
        }
        return res.status(200).json({message:"order update sucessfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json("database Error");
    }
}


export const deleteOrder = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `DELETE FROM orders WHERE order_id=$1 RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Order not found" });
        }

        return res.status(200).json({
            message: "Order deleted successfully",
            data: result.rows[0]
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};