import { Route, Routes } from "react-router-dom"
import { Home } from "../Pages/Home"
import { About } from "../Pages/About"
import { Products } from "../Pages/Products"
import { UserForm } from "../Pages/UserForm"
import { Login } from "../Features/Authentication/Login"
import { Signup } from "../Features/Authentication/Signup"
import { Singleproduct } from "../Features/Productlist/Singleproduct"
import { Cart } from "../Pages/Cart"
import { Contact } from "../Pages/Contact"
import { ProtectedRoute } from "../Utilities/ProtectedRoute"
import { Customer } from "../Pages/Customer"
import { Orders } from "../Pages/Orders"

export const AppRouter = () => {
    return (
        <>
            <Routes>
                <Route path="/home" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/products" element={<Products />} />
                <Route path ="/contact" element={<Contact/>}/>
                <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
                <Route path="/" element={<UserForm />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/login" element={<Login />} />
                <Route path="/product/:id" element={<Singleproduct />} />
                <Route path="/customer" element={<ProtectedRoute><Customer /></ProtectedRoute>} />
                <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />

            </Routes>
        </>
    )
}
