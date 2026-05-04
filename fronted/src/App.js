import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import AuthProvider from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";
import Sidebar from "./pages/sidebar";
import Footer from "./pages/footer";
import Header from "./pages/header"
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";
import AddProduct from "./pages/add-product";
import ViewProduct from "./pages/view-product";
import UpdateProduct from "./pages/update-product";
import AddOrder from "./pages/add-order";
import ViewOrder from "./pages/view-order";
import UpdateOrder from "./pages/update-order";
import AddOrderItem from "./pages/add-orderItem";
import ViewOrderItem from "./pages/view-orderItem";
import UpdateOrderItem from "./pages/update-orderItem";
import AddCart from "./pages/add-cart";
import ViewCart from "./pages/view-cart";
import UpdateCart from "./pages/update-cart";
import AddAddress from "./pages/add-address";
import ViewAddress from "./pages/view-address";
import UpdateAddress from "./pages/update-address";
import AddReview from "./pages/add-review";
import ViewReview from "./pages/view-review";
import UpdateReview from "./pages/update-review";
import ShopHome from "./pages/shop/ShopHome";

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [FooterOpen, setFooterOpen] = React.useState(false);
  const [headerOpen, setHeaderOpen] = React.useState(false);
  const location = useLocation();
  const hideSidebarPaths = ["/", "/login", "/register"];
  const shouldHideSidebar = hideSidebarPaths.includes(location.pathname.toLocaleLowerCase());

  const hideFooterPaths = ["/", "/login", "/register"];
  const shouldHideFooter = hideFooterPaths.includes(location.pathname.toLocaleLowerCase());

  const hideHeaderPaths = ["/", "/login", "/register"];
  const shouldHideHeader = hideHeaderPaths.includes(location.pathname.toLocaleLowerCase());

  return (
    <AuthProvider>
      {!shouldHideSidebar && <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />}
      {!shouldHideHeader && <Header headerOpen={headerOpen} setSidebarOpen={setSidebarOpen} />}

      <Routes>
        <Route path="/" element={<ShopHome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/add-product" element={<ProtectedRoute><AddProduct /></ProtectedRoute>} />
        <Route path="/view-product" element={<ProtectedRoute><ViewProduct /></ProtectedRoute>} />
        <Route path="/update-product/:id" element={<ProtectedRoute><UpdateProduct /></ProtectedRoute>} />
        <Route path="/add-order" element={<ProtectedRoute><AddOrder /></ProtectedRoute>} />
        <Route path="/view-order" element={<ProtectedRoute><ViewOrder /></ProtectedRoute>} />
        <Route path="/update-order/:id" element={<ProtectedRoute><UpdateOrder /></ProtectedRoute>} />
        <Route path="/add-orderItem" element={<ProtectedRoute><AddOrderItem /></ProtectedRoute>} />
        <Route path="/view-orderItem" element={<ProtectedRoute><ViewOrderItem /></ProtectedRoute>} />
        <Route path="/update-orderItem/:id" element={<ProtectedRoute><UpdateOrderItem /></ProtectedRoute>} />
        <Route path="/add-cart" element={<ProtectedRoute><AddCart /></ProtectedRoute>} />
        <Route path="/view-cart" element={<ProtectedRoute><ViewCart /></ProtectedRoute>} />
        <Route path="/update-cart/:id" element={<ProtectedRoute><UpdateCart /></ProtectedRoute>} />
        <Route path="/add-address" element={<ProtectedRoute><AddAddress /></ProtectedRoute>} />
        <Route path="/view-address" element={<ProtectedRoute><ViewAddress /></ProtectedRoute>} />
        <Route path="/update-address/:id" element={<ProtectedRoute><UpdateAddress /></ProtectedRoute>} />
        <Route path="/add-review" element={<ProtectedRoute><AddReview /></ProtectedRoute>} />
        <Route path="/view-review" element={<ProtectedRoute><ViewReview /></ProtectedRoute>} />
        <Route path="/update-review/:id" element={<ProtectedRoute><UpdateReview /></ProtectedRoute>} />

      </Routes>
      {!shouldHideFooter && <Footer footerOpen={FooterOpen} setFooterOpen={setFooterOpen} />}
    </AuthProvider>
  );
};
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

