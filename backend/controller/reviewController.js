import pool from "../config/db.js"
export const addReview=async(req,res)=>{
    try{
        const {user_id,product_id,rating,comment}=req.body;
        if(!user_id || !product_id || !rating || !comment){
            return res.status(400).json("All fields are required");
        }
        const result=await pool.query(`INSERT INTO reviews(user_id,product_id,rating,comment)VALUES($1,$2,$3,$4)RETURNING *`,[user_id,product_id,rating,comment]);
        return res.status(200).json({message:"Review Add successfully",data:result.rows[0]});

    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllReview=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT * FROM reviews`);
        return res.status(200).json(result.rows);
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}


export const getReview=async(req,res)=>{
    try{
        const{id}=req.params;
        const result=await pool.query(`SELECT * FROM reviews WHERE review_id=$1`,[id]);
        if(result.rows.length==0){
            return res.status(401).json("Data is not found");
        }
        return res.status(200).json(result.rows[0]);
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}


export const updateReview = async (req, res) => {
    try {
        const { id } = req.params;
        const { user_id, product_id, rating, comment } = req.body;

        if (!user_id || !product_id || !rating || !comment) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const result = await pool.query(
            `UPDATE reviews 
             SET user_id=$1, product_id=$2, rating=$3, comment=$4 
             WHERE review_id=$5 RETURNING *`,
            [user_id, product_id, rating, comment, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data not found" });
        }

        return res.status(200).json({
            message: "Review updated successfully",
            data: result.rows[0]
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};


export const deleteReview = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `DELETE FROM reviews WHERE review_id=$1 RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data not found" });
        }

        return res.status(200).json({
            message: "Review deleted successfully",
            data: result.rows[0]
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};