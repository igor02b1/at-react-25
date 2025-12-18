import React from "react";
import ProductDetail from './Pages/ProductDetail/ProductDetail';
import ProductForm from './Pages/ProductForm/ProductForm';
import ProductList from './Pages/ProductList/ProductList';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header/Header";

const AppRoutes = () => {
    return (
        <Router>
            <Header />
            <Routes>
                <Route path="/" element={<ProductList/>}></Route>
                <Route path="/novo" element={<ProductForm/>}></Route>
                <Route path="/novo/:id" element={<ProductForm/>}></Route>
                <Route path="/produtos/:id" element={<ProductDetail/>}></Route>              
            </Routes>
        </Router>
    )
}

export default AppRoutes;