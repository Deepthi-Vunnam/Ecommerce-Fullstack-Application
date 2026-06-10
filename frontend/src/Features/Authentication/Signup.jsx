// Signup.jsx

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../../api/api"
import "./Signup.css"

export const Signup = () => {

    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        mobile: ""
    })

    const [errors, setErrors] = useState({
        name: "",
        email: "",
        password: "",
        mobile: ""
    })

    const [signupError, setSignupError] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

    // PATTERNS

    let usernameP =
        /^[A-Z][a-z]+(?: [a-z]+)*$/
    let passwordP =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#%^*]).{8,}$/

    let emailP =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    let mobileP =
        /^[6-9][0-9]{9}$/

    // HANDLE CHANGE

    function handleChange(e) {

        let { value } = e.target
        let name = e.target.dataset.field

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    // VALIDATION

    async function validation(e) {

        e.preventDefault()
        setSignupError("")

        let isValid = true

        let newErrors = {
            name: "",
            email: "",
            password: "",
            mobile: ""
        }

        // NAME

        if (!usernameP.test(formData.name)) {

            newErrors.name =
                "Name must start with capital letter (e.g. Deepthi vunnam)"
            isValid = false
        }

        // PASSWORD

        if (!passwordP.test(formData.password)) {

            newErrors.password =
                "Password must be 8+ chars with A-Z, a-z, 0-9, symbol"
            isValid = false
        }

        // EMAIL

        if (!emailP.test(formData.email)) {

            newErrors.email =
                "Please Enter Valid Email"

            isValid = false
        }

        // MOBILE

        if (!mobileP.test(formData.mobile)) {

            newErrors.mobile =
                "Please Enter Valid Mobile Number"

            isValid = false
        }

        setErrors(newErrors)

        // SUCCESS

        if (isValid) {

            try {
                setIsSubmitting(true)

                await api.post("/auth/signup", formData)

                alert("Successfully Signup. Please Login")

                navigate("/login")
            } catch (error) {
                setSignupError(
                    error.response?.data?.message || "Signup failed. Please try again."
                )
            } finally {
                setIsSubmitting(false)
            }
        }
    }

    return (

        <div className="signup-page">

            <div className="signup-card">

                <div className="auth-header">

                    <div className="auth-icon">
                        <i className="fa-solid fa-user-plus"></i>
                    </div>

                    <h2 className="form-title">
                        Create Account
                    </h2>

                    <p className="form-subtitle">
                        Register and continue shopping
                    </p>

                </div>

                <form onSubmit={validation} autoComplete="off">

                    {/* NAME */}

                    <div className="input-group">

                        <div className={`input-box ${errors.name ? "error-border" : ""}`}>

                            <i className="fa-solid fa-user"></i>

                            <input
                                type="text"
                                placeholder="Full Name"
                                name="signupName"
                                data-field="name"
                                autoComplete="new-password"
                                value={formData.name}
                                onChange={handleChange}
                                className="custom-input"
                            />

                        </div>

                        <p className="error-text">
                            {errors.name}
                        </p>

                    </div>

                    {/* EMAIL */}

                    <div className="input-group">

                        <div className={`input-box ${errors.email ? "error-border" : ""}`}>

                            <i className="fa-solid fa-envelope"></i>

                            <input
                                type="email"
                                placeholder="Email"
                                name="signupEmail"
                                data-field="email"
                                autoComplete="new-password"
                                value={formData.email}
                                onChange={handleChange}
                                className="custom-input"
                            />

                        </div>

                        <p className="error-text">
                            {errors.email}
                        </p>

                    </div>

                    {/* PASSWORD */}

                    <div className="input-group">

                        <div className={`input-box ${errors.password ? "error-border" : ""}`}>

                            <i className="fa-solid fa-lock"></i>

                            <input
                                type="password"
                                placeholder="Password"
                                name="signupPassword"
                                data-field="password"
                                autoComplete="new-password"
                                value={formData.password}
                                onChange={handleChange}
                                className="custom-input"
                            />

                        </div>

                        <p className="error-text">
                            {errors.password}
                        </p>

                    </div>

                    {/* MOBILE */}

                    <div className="input-group">

                        <div className={`input-box ${errors.mobile ? "error-border" : ""}`}>

                            <i className="fa-solid fa-phone"></i>

                            <input
                                type="text"
                                placeholder="Mobile Number"
                                name="signupMobile"
                                data-field="mobile"
                                autoComplete="new-password"
                                value={formData.mobile}
                                onChange={handleChange}
                                className="custom-input"
                            />

                        </div>

                        <p className="error-text">
                            {errors.mobile}
                        </p>

                    </div>

                    <p className="login-error">
                        {signupError}
                    </p>

                    <button className="submit-btn" disabled={isSubmitting}>
                        {isSubmitting ? "SIGNING UP..." : "SIGN UP"}
                    </button>

                </form>

                <p className="switch-text">

                    Already have account ?

                    <span
                        className="switch-link"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </span>

                </p>

            </div>

        </div>
    )
}
