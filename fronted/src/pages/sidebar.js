import React, { ueState, useState } from "react";
import { FaJediOrder, FaProductHunt, FaRegCircle, FaTachometerAlt, FaSitemap, FaCartArrowDown, FaAddressCard, FaStar } from 'react-icons/fa';
import { Link } from "react-router-dom";
const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
    const closeSidebar = () => {
        setSidebarOpen && setSidebarOpen(false);
    }

    const [isProductOpen, setIsProductOpen] = useState("");
    const [isOrderOpen, setIsOrderOpen] = useState("");
    const [isOrderItemOpen, setIsOrderItemOpen] = useState("");
    const [isCartOpen, setIsCartOpen] = useState("");
    const [isAddressOpen, setIsAddressOpen] = useState("");
    const [isReviewOpen, setIsReviewOpen] = useState("");

    const toggleProduct = () => {
        setIsProductOpen(!isProductOpen);
        setIsOrderOpen(false);
        setIsOrderItemOpen(false);
        setIsCartOpen(false);
        setIsAddressOpen(false);
        setIsReviewOpen(false);
    }
    const toggleOrder = () => {
        setIsOrderOpen(!isOrderOpen);
        setIsProductOpen(false);
        setIsOrderItemOpen(false);
        setIsCartOpen(false);
        setIsAddressOpen(false);
        setIsReviewOpen(false);
    }
    const toggleOrderItem = () => {
        setIsOrderItemOpen(!isOrderItemOpen);
        setIsProductOpen(false);
        setIsOrderOpen(false);
        setIsCartOpen(false);
        setIsAddressOpen(false);
        setIsReviewOpen(false);
    }

    const toggleCart = () => {
        setIsCartOpen(!isCartOpen);
        setIsProductOpen(false);
        setIsOrderOpen(false);
        setIsOrderItemOpen(false);
        setIsAddressOpen(false);
        setIsReviewOpen(false);
    }

    const toggleAddress = () => {
        setIsAddressOpen(!isAddressOpen);
        setIsProductOpen(false);
        setIsOrderOpen(false);
        setIsOrderItemOpen(false);
        setIsCartOpen(false);
        setIsReviewOpen(false);
    }

    const toggleReview = () => {
        setIsReviewOpen(!isReviewOpen);
        setIsProductOpen(false);
        setIsOrderOpen(false);
        setIsOrderItemOpen(false);
        setIsCartOpen(false);
        setIsAddressOpen(false);
    }


    return (
        <>
            {sidebarOpen && <div className="sidebar-overlay " onClick={closeSidebar}></div>}

            <div className={`sidebar ${sidebarOpen ? "Open" : "closed"}`}>
                <div className="sidebar-menu">

                    <div className="menu-item">
                        <Link to="/dashboard" onClick={closeSidebar}> <span className="icon"> <FaTachometerAlt /></span> Dashboard</Link>
                    </div>

                    <div className="menu-item dropdown-toggle" onClick={toggleProduct}>
                        <Link to="#"> <span className="icon"> <FaProductHunt /> </span> Product</Link>
                    </div>

                    {isProductOpen && (
                        <div className="dropdown-content open">
                            <div className="dropdown-item" >
                                <Link to="/add-product" onClick={closeSidebar}> <span className="icon"><FaRegCircle /></span> Add Product</Link>
                            </div>

                            <div className="dropdown-item" >
                                <Link to="/view-product" onClick={closeSidebar}> <span className="icon"><FaRegCircle /></span> View Product</Link>
                            </div>
                        </div>
                    )}


                    <div className="menu-item dropdown-toggle" onClick={toggleAddress}>
                        <Link to="#"> <span className="icon"> <FaAddressCard /> </span> Address</Link>
                    </div>

                    {isAddressOpen && (
                        <div className="dropdown-content open">
                            <div className="dropdown-item" >
                                <Link to="/add-address" onClick={closeSidebar}> <span className="icon"><FaRegCircle /></span> Add Address</Link>
                            </div>

                            <div className="dropdown-item" >
                                <Link to="/view-address" onClick={closeSidebar}> <span className="icon"><FaRegCircle /></span> View Address</Link>
                            </div>
                        </div>
                    )}


                    <div className="menu-item dropdown-toggle" onClick={toggleOrder}>
                        <Link to="#"> <span className="icon"> <FaJediOrder /> </span> Order</Link>
                    </div>

                    {isOrderOpen && (
                        <div className="dropdown-content open">
                            <div className="dropdown-item" >
                                <Link to="/add-order" onClick={closeSidebar}> <span className="icon"><FaRegCircle /></span> Add Order</Link>
                            </div>

                            <div className="dropdown-item" >
                                <Link to="/view-order" onClick={closeSidebar}> <span className="icon"><FaRegCircle /></span> View Order</Link>
                            </div>
                        </div>
                    )}

                    <div className="menu-item dropdown-toggle" onClick={toggleOrderItem}>
                        <Link to="#"> <span className="icon"> <FaSitemap /> </span> Order  Item</Link>
                    </div>

                    {isOrderItemOpen && (
                        <div className="dropdown-content open">
                            <div className="dropdown-item" >
                                <Link to="/add-orderItem" onClick={closeSidebar}> <span className="icon"><FaRegCircle /></span> Add Order Item</Link>
                            </div>

                            <div className="dropdown-item" >
                                <Link to="/view-orderItem" onClick={closeSidebar}> <span className="icon"><FaRegCircle /></span> View Order Item</Link>
                            </div>
                        </div>
                    )}

                    <div className="menu-item dropdown-toggle" onClick={toggleCart}>
                        <Link to="#"> <span className="icon"> <FaCartArrowDown /> </span> Cart</Link>
                    </div>

                    {isCartOpen && (
                        <div className="dropdown-content open">
                            <div className="dropdown-item" >
                                <Link to="/add-cart" onClick={closeSidebar}> <span className="icon"><FaRegCircle /></span> Add Cart</Link>
                            </div>

                            <div className="dropdown-item" >
                                <Link to="/view-cart" onClick={closeSidebar}> <span className="icon"><FaRegCircle /></span> View Cart</Link>
                            </div>
                        </div>
                    )}


                    <div className="menu-item dropdown-toggle" onClick={toggleReview}>
                        <Link to="#"> <span className="icon"> <FaStar /> </span> Review</Link>
                    </div>

                    {isReviewOpen && (
                        <div className="dropdown-content open">
                            <div className="dropdown-item" >
                                <Link to="/add-review" onClick={closeSidebar}> <span className="icon"><FaRegCircle /></span> Add Review</Link>
                            </div>

                            <div className="dropdown-item" >
                                <Link to="/view-review" onClick={closeSidebar}> <span className="icon"><FaRegCircle /></span> View Review</Link>
                            </div>
                        </div>
                    )}




                </div>
            </div>

        </>
    )
}

export default Sidebar;