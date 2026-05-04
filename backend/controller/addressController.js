import pool from "../config/db.js";
export const addAddress=async(req,res)=>{
    try{
        const {user_id,full_name,phone,city,address}=req.body;
        if(!user_id || !full_name || !phone || !city || !address){
            return res.status(400).json("All fields are required");
        }
        const result=await pool.query(`INSERT INTO addresses(user_id,full_name,phone,city,address)VALUES($1,$2,$3,$4,$5)RETURNING *`,[user_id,full_name,phone,city,address]);
        return res.status(200).json({message:"Address add successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}
export const getAllAddress=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT * FROM addresses`);
        return res.status(200).json(result.rows);
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAddress=async(req,res)=>{
    try{
        const{id}=req.params;
        const result=await pool.query(`SELECT * FROM addresses WHERE address_id=$1`,[id]);
        if(result.rows.length===0){
            return res.status(404).json("Address not found");
        }
        return res.status(200).json(result.rows[0]);
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}


export const updateAddress=async(req,res)=>{
    try{
        const { id } = req.params;
        const {user_id,full_name,phone,city,address}=req.body;
        if(!user_id || !full_name || !phone || !city || !address){
            return res.status(400).json("All fields are required");
        }
        const result=await pool.query(`UPDATE addresses set user_id=$1,full_name=$2,phone=$3,city=$4,address=$5 WHERE address_id=$6 RETURNING *`,[user_id,full_name,phone,city,address,id]);
         if (result.rows.length === 0) {
            return res.status(404).json({ message: "Address not found" });
        }
        return res.status(200).json({message:"Address update successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const deleteAddress = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM addresses WHERE address_id=$1 RETURNING *`,[id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Address not found" });
        }
        return res.status(200).json({
            message: "Address deleted successfully",
            data: result.rows[0]
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};