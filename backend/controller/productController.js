import pool from "../config/db.js";
export const addProduct = async (req, res) => {
    try {
        const { name, description, price,category,brand,stock } = req.body;
        const image = req.file ? req.file.filename : null;
        if (!name || !description || !price || !image || !stock) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const result = await pool.query(`INSERT INTO products (name,description,price,category,brand,image,stock)VALUES($1,$2,$3,$4,$5,$6,$7)RETURNING *`, [name, description, price, category, brand, image, stock]);
        return res.status(200).json({ message: "Prodcut add successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllProduct = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM products`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM products WHERE product_id=$1`, [id]);
        if (result.rows.length == 0) {
            return result.status(401).json("Data not found");
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price,category,brand,stock } = req.body;
        const image = req.file ? req.file.filename : null;
        const oldProduct = await pool.query("SELECT * FROM products WHERE product_id=$1",[id]);

        if (oldProduct.rows.length === 0) {
            return res.status(404).json("Product not found");
        }
        const finalImage = image || oldProduct.rows[0].image;
        const result = await pool.query(`UPDATE products SET name=$1, description=$2, price=$3, category=$4, brand=$5, image=$6, stock=$7 WHERE product_id=$8 RETURNING *`, [name, description, price, category, brand, finalImage, stock, id]);

        res.status(200).json({
            message: "Product updated successfully",
            data: result.rows[0]
        });

    } 
    catch (err) {
        console.error(err);
        res.status(500).json("Database Error");
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM products WHERE product_id=$1 RETURNING *`, [id]);
        if (result.rows.length == 0) {
            return result.status(401).json("Data not found");
        }
        return res.status(200).json({ message: "Delete product successfully" });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}