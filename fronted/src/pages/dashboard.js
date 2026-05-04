import React, { useState, useEffect } from "react";
import "./style/style.css"
import { FaUser, FaProductHunt, FaJediOrder, FaSitemap, FaCartArrowDown, FaStar } from "react-icons/fa";
const Dashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const token = localStorage.getItem("token");

                const result = await fetch(`http://localhost:5000/api/dashboard`, {
                    headers: { Authorization: `Bearer ${token}` }, // 👈 FIXED
                });

                if (!result.ok) {
                    let errMsg = "Dashboard Error";
                    try {
                        const errData = await result.json();
                        errMsg = errData.message || errMsg;
                    } catch {
                        errMsg = `server returned status ${result.status}`;
                    }
                    throw new Error(errMsg);
                }

                const res = await result.json();
                setData(res);
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) return <h3>Loading Dashboard...</h3>;

    if (error) return <h3 style={{ color: "red" }}>{error}</h3>;


    return (
        <div className="container">
            <h3 className="title" >Admin Dashboard</h3>
            <div className="e-grid">
                <div className="e-card">
                    <div className="e-info">
                        <h3>Users</h3>
                        <h3 className="icon"><FaUser /></h3>
                    </div>
                    <p className="title2">{data.user}</p>
                </div>

                <div className="e-card1">
                    <div className="e-info">
                        <h3>Product</h3>
                        <h3 className="icon"><FaProductHunt /></h3>
                    </div>
                    <p className="title2">{data.product}</p>
                </div>

                <div className="e-card2">
                    <div className="e-info">
                        <h3>Order</h3>
                        <h3 className="icon"><FaJediOrder /></h3>
                    </div>
                    <p className="title2">{data.order}</p>
                </div>
            </div>
            <div className="e-grid">
                <div className="e-card3">
                    <div className="e-info">
                        <h3>Order Item</h3>
                        <h3 className="icon"><FaSitemap /></h3>
                    </div>
                    <p className="title2">{data.orderItem}</p>
                </div>

                <div className="e-card4">
                    <div className="e-info">
                        <h3>Cart</h3>
                        <h3 className="icon"><FaCartArrowDown /></h3>
                    </div>
                    <p className="title2">{data.cart}</p>
                </div>

                <div className="e-card5">
                    <div className="e-info">
                        <h3>Review</h3>
                        <h3 className="icon"><FaStar /></h3>
                    </div>
                    <p className="title2">{data.review}</p>
                </div>
            </div>


            <section className="recent">
                <div class="chart-box">
                    <h3>Monthly Activity</h3>
                    <div class="chart" id="chart">
                        <div className="bar" style={{ height: "60%" }}></div>
                        <div className="bar" style={{ height: "40%" }}></div>
                        <div className="bar" style={{ height: "70%" }}></div>
                        <div className="bar" style={{ height: "90%" }}></div>
                        <div className="bar" style={{ height: "50%" }}></div>
                        <div className="bar" style={{ height: "80%" }}></div>
                        <div className="bar" style={{ height: "65%" }}></div>
                    </div>
                </div>
            </section>

            <section className="pending">
                <div class="pending1">
                    <h3>Pending Orders</h3>
                    <h3 className="title" >20k</h3>
                    <div className="circle-progress">
                        <div className="circle-progress-bar"></div>
                    </div>
                    <p>You have {data.pendingOrders} pending orders.</p>
                </div>
            </section>


        </div>
    )
}
export default Dashboard