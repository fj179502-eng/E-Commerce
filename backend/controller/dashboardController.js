import pool from "../config/db.js";
export const getDashboard = async (req, res) => {
    try {
        const user = await pool.query(`SELECT COUNT(*) FROM users`);
        const order = await pool.query(`SELECT COUNT(*) FROM orders`);
        const product = await pool.query(`SELECT COUNT(*) FROM products`);
        const orderItem = await pool.query(`SELECT COUNT(*) FROM order_items`);
        const cart = await pool.query(`SELECT COUNT(*) FROM cart`);
        const review = await pool.query(`SELECT COUNT(*) FROM reviews`);
        const pendingOrders = await pool.query(`SELECT COUNT(*) FROM orders WHERE status='Pending'`);

        res.json({
            user: user.rows[0].count,
            order: order.rows[0].count,
            product: product.rows[0].count,
            orderItem: orderItem.rows[0].count,
            cart: cart.rows[0].count,
            review: review.rows[0].count,
            pendingOrders: pendingOrders.rows[0].count
        })

    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}