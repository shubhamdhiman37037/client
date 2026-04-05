import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Users, Menu, Home } from "react-feather";
import { logo } from "../../common/asset-images";

function Sidebar() {
    const location = useLocation();
    const isActive = (path) => location.pathname.startsWith(path);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 992) {
                document.body.classList.remove("menu-expanded");
            } else {
                if (!document.body.classList.contains("menu-expanded")) {
                    document.body.classList.add("menu-expanded");
                }
            }
        };
        handleResize();
        window.addEventListener("resize", handleResize);

        const offCanvas = document.querySelector(".main-menu");
        if (window.innerWidth < 768 && offCanvas?.classList.contains("menu-open")) {
            offCanvas.classList.remove("menu-open");
        }
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, [location.pathname]);

    const handleToggle = () => {
        console.log()
        const sidebar = document.querySelector(".main-menu");
        sidebar.classList.toggle("menu-open");
        document.body.classList.toggle("menu-expanded");
    };
    return (
        <>
            <div className="main-menu menu-fixed menu-light menu-accordion menu-shadow menu-native-scroll"
                data-scroll-to-active="true" style={{ maxHeight: "100vh", overflowY: "auto" }}>
                <div className="navbar-header">
                    <ul className="nav navbar-nav flex-row">
                        <li className="nav-item me-auto">
                            <Link className="navbar-brand" to="/">
                                <span className="brand-logo"></span>
                                <h2 className="brand-text">
                                    <img src={logo} alt="" />
                                </h2>
                            </Link>
                        </li>
                        <li className="nav-item nav-toggle">
                            <Link className="nav-link modern-nav-toggle pe-0 d-xl-none"
                                onClick={handleToggle} data-bs-toggle="collapse">
                                <i className="ph ph-x-circle fs-2"></i>
                            </Link>
                        </li>
                    </ul>
                </div>
                <div className="shadow-bottom" />
                <div className="main-menu-content">
                    <ul className="navigation navigation-main" id="main-menu-navigation" data-menu="menu-navigation">
                        <li className={`nav-item ${isActive("/dashboard") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/dashboard">
                                <i className="ph ph-house"></i>
                                <span className="menu-title text-truncate">Dashboard</span>
                            </Link>
                        </li>
                        <li className={`nav-item ${isActive("/users") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/users">
                                <i className="ph ph-user"></i>
                                <span className="menu-title text-truncate">Tenants</span>
                            </Link>
                        </li>
                        <li className={`nav-item ${isActive("/landloard") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/landloard">
                                <i className="ph ph-user-check"></i>
                                <span className="menu-title text-truncate">Landlord</span>
                            </Link>
                        </li>
                        <li className={`nav-item ${isActive("/category") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/category">
                                <i className="ph ph-rows"></i>
                                <span className="menu-title text-truncate">Category</span>
                            </Link>
                        </li>
                        <li className={`nav-item ${isActive("/properties") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/properties">
                                <i className="ph ph-warehouse"></i>
                                <span className="menu-title text-truncate">Properties</span>
                            </Link>
                        </li>
                        {/* <li className={`nav-item ${isActive("/preference") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/preference">
                                <Users size={15} />
                                <span className="menu-title text-truncate">Preference</span>
                            </Link>
                        </li> */}
                        <li className={`nav-item ${isActive("/feature") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/feature">
                                <i className="ph ph-feather"></i>
                                <span className="menu-title text-truncate">Amenities</span>
                            </Link>
                        </li>
                        <li className={`nav-item ${isActive("/lease") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/lease">
                                <i className="ph ph-currency-circle-dollar"></i>
                                <span className="menu-title text-truncate">Lease</span>
                            </Link>
                        </li>
                        <li className={`nav-item ${isActive("/blog") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/blog">
                                <i className="ph ph-newspaper"></i>
                                <span className="menu-title text-truncate">Blogs</span>
                            </Link>
                        </li>
                        {/* <li className={`nav-item ${isActive("/favourite-properties") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/favourite-properties">
                            <i className="ph ph-heart"></i>
                                <span className="menu-title text-truncate">Favourite Properties</span>
                            </Link>
                        </li> */}
                        {/* <li className={`nav-item ${isActive("/Ratings") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/Ratings">
                            <i className="ph ph-receipt"></i>
                                <span className="menu-title text-truncate">Rating</span>
                            </Link>
                        </li> */}
                        <li className={`nav-item ${isActive("/reported-users") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/reported-users">
                                <i className="ph ph-receipt"></i>
                                <span className="menu-title text-truncate">Tenant Reviews</span>
                            </Link>
                        </li>
                        <li className={`nav-item ${isActive("/reported-landlords") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/reported-landlords">
                                <i className="ph ph-receipt"></i>
                                <span className="menu-title text-truncate">Landlord Reviews</span>
                            </Link>
                        </li>
                        <li className={`nav-item ${isActive("/subscribers") || isActive("/subscriber/") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/subscribers">
                                <i className="ph ph-credit-card"></i>
                                <span className="menu-title text-truncate">Subscriber Users</span>
                            </Link>
                        </li>

                        <li className={`nav-item ${isActive("/faq") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/faq">
                                <i className="ph ph-list-bullets"></i>
                                <span className="menu-title text-truncate">FAQ</span>
                            </Link>
                        </li>
                        <li className={`nav-item ${isActive("/about-us") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/about-us">
                                <i className="ph ph-info"></i>
                                <span className="menu-title text-truncate">About Us</span>
                            </Link>
                        </li>
                        <li className={`nav-item ${isActive("/privacy-policy") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/privacy-policy">
                                <i className="ph ph-file"></i>
                                <span className="menu-title text-truncate">Privacy Policy</span>
                            </Link>
                        </li>
                        <li className={`nav-item ${isActive("/terms-conditions") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/terms-conditions">
                                <i className="ph ph-check-square-offset"></i>
                                <span className="menu-title text-truncate">Terms and Conditions</span>
                            </Link>
                        </li>
                        <li className={`nav-item ${isActive("/contact-us") ? "active" : ""}`}>
                            <Link className="d-flex align-items-center" to="/contact-us">
                                <i className="ph ph-phone-call"></i>
                                <span className="menu-title text-truncate">Contact Us</span>
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
}
export default Sidebar;
