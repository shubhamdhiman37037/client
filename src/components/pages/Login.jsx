import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { userLogin } from '../../apis/authenticationApis'
import { useDispatch, useSelector } from "react-redux"
import { login, logo } from '../../common/asset-images';

function Login() {
    const dispatch = useDispatch()
    const state = useSelector((state) => state.userLogin)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [emailError, setEmailError] = useState('')
    const [passwordError, setPasswordError] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const navigate = useNavigate()
    useEffect(() => {
        const auth = localStorage.getItem('user');
        if (auth) {
            navigate('/dashboard');
        }
    }, [navigate]);

    const [errorMessage, setErrorMessage] = useState("");

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            setEmailError('Email is required');
            return false;
        } else if (!emailRegex.test(email)) {
            setEmailError('Please enter a valid email address');
            return false;
        } else {
            setEmailError('');
            return true;
        }
    };

    const validatePassword = (password) => {
        if (!password) {
            setPasswordError('Password is required');
            return false;
        } else if (password.length < 6) {
            setPasswordError('Password must be at least 6 characters');
            return false;
        } else {
            setPasswordError('');
            return true;
        }
    };

    const handleEmailChange = (e) => {
        const value = e.target.value;
        setEmail(value);
        validateEmail(value);
    };

    const handlePasswordChange = (e) => {
        const value = e.target.value;
        setPassword(value);
        validatePassword(value);
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const handleLogin = async () => {
        const isEmailValid = validateEmail(email);
        const isPasswordValid = validatePassword(password);

        if (!isEmailValid || !isPasswordValid) {
            return;
        }

        try {
            const resultAction = await dispatch(userLogin({ email, password }));
            if (userLogin.fulfilled.match(resultAction)) {
                setErrorMessage("");
                navigate("/dashboard");
            } else {
                setErrorMessage(resultAction?.payload?.message);
            }
        } catch (error) {
            setErrorMessage("Unexpected error occurred.");
        }
    };

    const customStyles = `
    body {
      overflow: hidden;
    }
    .validation-error {
      color: #ea5455;
      font-size: 0.857rem;
      margin-top: 0.25rem;
    }
    .password-toggle-icon {
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    `;

    return (
        <>
            <style>{customStyles}</style>
            <div className="app-content">
                <div className="content-overlay" />
                <div className="header-navbar-shadow" />
                <div className="content-wrapper">
                    <div className="content-header row"></div>
                    <div className="content-body">
                        <div className="auth-wrapper auth-v2">
                            <div className="auth-inner row m-0">
                                <a className="brand-logo" href="#">
                                    <img src={logo} alt="" />
                                </a>
                                <div className="d-none d-lg-flex col-lg-7 align-items-center p-5">
                                    <div className="w-100 d-lg-flex align-items-center justify-content-center px-5">
                                        <img className="img-fluid" src={login} alt="Login V2" />
                                    </div>
                                </div>
                                <div className="d-flex col-lg-5 pt-5 pt-md-0 align-items-md-center auth-bg px-2 p-lg-5">
                                    <div className="col-12 col-sm-8 col-md-6 col-lg-12 px-xl-2 mx-auto">
                                        <h2 className="card-title fw-bold mb-1">
                                            Welcome to Tenants Review! 👋
                                        </h2>
                                        <p className="card-text mb-2">
                                            Please sign-in to your account and start the adventure
                                        </p>
                                        {errorMessage && (
                                            <div className="alert alert-danger mt-2" role="alert">
                                                {errorMessage}
                                            </div>
                                        )}
                                        <div className="auth-login-form mt-2">
                                            <div className="mb-1">
                                                <label className="form-label" htmlFor="login-email">
                                                    Email
                                                </label>
                                                <input
                                                    onChange={handleEmailChange}
                                                    value={email}
                                                    className={`form-control ${emailError ? 'error' : ''}`}
                                                    id="login-email"
                                                    type="text"
                                                    name="login-email"
                                                    placeholder="Enter your email"
                                                    aria-describedby="login-email"
                                                    autoFocus=""
                                                    tabIndex={1}
                                                />
                                                {emailError && <div className="validation-error">{emailError}</div>}
                                            </div>
                                            <div className="mb-1">
                                                <div className="d-flex justify-content-between">
                                                    <label className="form-label" htmlFor="login-password">
                                                        Password
                                                    </label>
                                                </div>
                                                <div className="input-group input-group-merge form-password-toggle">
                                                    <input
                                                        onChange={handlePasswordChange}
                                                        value={password}
                                                        className={`form-control form-control-merge ${passwordError ? 'error' : ''}`}
                                                        id="login-password"
                                                        type={showPassword ? "text" : "password"}
                                                        name="login-password"
                                                        placeholder="············"
                                                        aria-describedby="login-password"
                                                        tabIndex={2}
                                                    />
                                                    <span
                                                        className={`input-group-text cursor-pointer password-toggle-icon ${passwordError ? 'error' : ''}`}
                                                        onClick={togglePasswordVisibility}
                                                    >
                                                        {showPassword ? (
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-eye-off">
                                                                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                                                                <line x1="1" y1="1" x2="23" y2="23"></line>
                                                            </svg>
                                                        ) : (
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-eye">
                                                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                                                <circle cx="12" cy="12" r="3"></circle>
                                                            </svg>
                                                        )}
                                                    </span>
                                                </div>
                                                {passwordError && <div className="validation-error">{passwordError}</div>}
                                            </div>
                                            <button onClick={handleLogin} className="btn btn-primary w-100" tabIndex={4}>
                                                Sign in
                                            </button>
                                        </div>
                                        {/* <p className="text-center mt-2">
                                            <span>Forget Your Password?</span>
                                            <Link to="/forget-password">
                                                <span>&nbsp;Forget Password</span>
                                            </Link>
                                        </p> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Login