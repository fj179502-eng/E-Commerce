import pool from "../config/db.js";

export const addCart = async (req, res) => {
    try {
        const { user_id, product_id, quantity } = req.body;
        if (!user_id || !product_id || !quantity) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const result = await pool.query(`INSERT INTO cart(user_id,product_id,quantity)VALUES($1,$2,$3)RETURNING *`, [user_id, product_id, quantity]);
        return res.status(200).json({ message: "Cart added successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}

export const getAllCart = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM cart`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}

export const getCart = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `SELECT * FROM cart WHERE cart_id = $1`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data not found" });
        }

        return res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};


export const updateCart = async (req, res) => {
    try {
        const { id } = req.params;
        const { user_id, product_id, quantity } = req.body;
        if (!user_id || !product_id || !quantity) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const result = await pool.query(`UPDATE cart SET user_id=$1,product_id=$2,quantity=$3 WHERE cart_id=$4 RETURNING *`, [user_id, product_id, quantity, id]);
        if (result.rows.length == 0) {
            return res.status(404).json({ message: "Data not found" });
        }

        return res.status(200).json({ message: "Cart updated successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}


export const deleteCart = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM cart WHERE cart_id = $1 RETURNING *`, [id]);
        if (result.rowCount === 0) {
            return res.status(404).json({ message: "Data not found" });
        }
        return res.status(200).json({ message: "Cart deleted successfully" });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};