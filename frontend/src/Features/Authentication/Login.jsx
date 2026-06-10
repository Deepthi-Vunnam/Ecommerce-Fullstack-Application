// Login.jsx

import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import api from "../../api/api"
import { useAuth } from "../../Utilities/AuthContext"
import "./Signup.css"

export const Login = () => {

    const navigate = useNavigate()
    const location = useLocation()
    const { login } = useAuth()

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })

    const [errors, setErrors] = useState({
        email: "",
        password: ""
    })

    const [loginError, setLoginError] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

    // PATTERNS

    let passwordP =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#%^*]).{8,}$/

    let emailP =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    // HANDLE CHANGE

    function handleChange(e) {

        let { value } = e.target
        let name = e.target.dataset.field

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    // LOGIN VALIDATION

    async function validation(e) {

        e.preventDefault()
        setLoginError("")

        let isValid = true

        let newErrors = {
            email: "",
            password: ""
        }

        // EMAIL

        if (!emailP.test(formData.email)) {

            newErrors.email =
                "Please Enter Valid Email"

            isValid = false
        }

        // PASSWORD

        if (!passwordP.test(formData.password)) {

            newErrors.password =
                "Password must be 8+ chars with A-Z, a-z, 0-9, symbol"
            isValid = false
        }

        setErrors(newErrors)

        // LOGIN CHECK

        if (isValid) {

            try {
                setIsSubmitting(true)

                const { data } = await api.post("/auth/login", formData)
                login(data.user)

                alert("Successfully Login")

                navigate(location.state?.from?.pathname || "/home", { replace: true })
            } catch (error) {
                setLoginError(
                    error.response?.data?.message || "Login failed. Please try again."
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
                        <i className="fa-solid fa-user"></i>
                    </div>

                    <h2 className="form-title">
                        Login
                    </h2>

                    <p className="form-subtitle">
                        Welcome Back
                    </p>

                </div>

                <form onSubmit={validation} autoComplete="off">

                    {/* EMAIL */}

                    <div className="input-group">

                        <div className={`input-box ${errors.email ? "error-border" : ""}`}>

                            <i className="fa-solid fa-envelope"></i>

                            <input
                                type="email"
                                placeholder="Email"
                                name="loginEmail"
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
                                name="loginPassword"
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

                    <div className="form-note">

                        <label className="remember-label">

                            <input type="checkbox" />

                            Remember me

                        </label>

                        <span className="forgot-link">
                            Forgot Password?
                        </span>

                    </div>

                    <p className="login-error">
                        {loginError}
                    </p>

                    <button className="submit-btn" disabled={isSubmitting}>
                        {isSubmitting ? "LOGGING IN..." : "LOGIN"}
                    </button>

                </form>

                <p className="switch-text">

                    Don’t have account ?

                    <span
                        className="switch-link"
                        onClick={() => navigate("/signup")}
                    >
                        Register
                    </span>

                </p>

            </div>

        </div>
    )
}
