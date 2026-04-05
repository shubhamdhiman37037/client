import React, { useState, useEffect } from "react";
import Layout from "../includes/Layout";
import { useDispatch, useSelector } from "react-redux";
import { updatePassword } from "../../apis/authenticationApis";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

function ChangePassword() {
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.user);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
    general: "",
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.email) {
      setEmail(user.email);
    }
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setErrors((prev) => ({
      ...prev,
      [e.target.name]: "",
      general: "",
    }));
  };

  const toggleOldPasswordVisibility = () => {
    setShowOldPassword(!showOldPassword);
  };

  const toggleNewPasswordVisibility = () => {
    setShowNewPassword(!showNewPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const changeOldPass = async (e) => {
    e.preventDefault();
    setErrors({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
      general: "",
    });
    const response = await dispatch(updatePassword({ email, ...formData }));
    if (response?.payload?.status !== 200) {
      const message = response.payload?.message || "Something went wrong";
      if (message.includes("Old password is missing")) {
        setErrors((prev) => ({ ...prev, oldPassword: message }));
      } else if (message.includes("New password is missing")) {
        setErrors((prev) => ({ ...prev, newPassword: message }));
      } else if (message.includes("confirm password is missing")) {
        setErrors((prev) => ({ ...prev, confirmPassword: message }));
      } else if (
        message.includes("new password and confirm password does not match")
      ) {
        setErrors((prev) => ({ ...prev, confirmPassword: message }));
      } else if (
        message.includes("Old password and new password cannot be same")
      ) {
        setErrors((prev) => ({ ...prev, newPassword: message }));
      } else if (message.includes("password does not match")) {
        setErrors((prev) => ({ ...prev, oldPassword: message }));
      } else {
        setErrors((prev) => ({ ...prev, general: message }));
      }
    } else {
      toast.success("Password Updated Successfully");
      setFormData({ oldPassword: "", newPassword: "", confirmPassword: "" });
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    }
  };

  const handleCancel = async () => {
    setFormData({ oldPassword: "", newPassword: "", confirmPassword: "" });
    setErrors({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
      general: "",
    });
    navigate("/dashboard");
  };

  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-overlay" />
        <div className="header-navbar-shadow" />
        <div className="content-wrapper container-xxl p-0">
          <div className="content-body">
            <section id="page-account-settings">
              <div className="row">
                <div className="col-md-12">
                  <div className="card">
                    <div className="card-body">
                      <form onSubmit={changeOldPass}>
                        <div className="row">
                          <div className="col-12 col-sm-8 mb-1">
                            <label className="form-label">Old Password</label>
                            <div className="input-group">
                              <input
                                type={showOldPassword ? "text" : "password"}
                                name="oldPassword"
                                className="form-control"
                                placeholder="Old Password"
                                value={formData.oldPassword}
                                onChange={handleChange}
                              />
                              <span
                                className="input-group-text cursor-pointer"
                                onClick={toggleOldPasswordVisibility}
                              >
                                <i
                                  className={`fa ${
                                    showOldPassword ? "fa-eye-slash" : "fa-eye"
                                  }`}
                                ></i>
                              </span>
                            </div>
                            {errors.oldPassword && (
                              <small className="text-danger">
                                {errors.oldPassword}
                              </small>
                            )}
                          </div>
                          <div className="col-12 col-sm-8 mb-1">
                            <label className="form-label">New Password</label>
                            <div className="input-group">
                              <input
                                type={showNewPassword ? "text" : "password"}
                                name="newPassword"
                                className="form-control"
                                placeholder="New Password"
                                value={formData.newPassword}
                                onChange={handleChange}
                              />
                              <span
                                className="input-group-text cursor-pointer"
                                onClick={toggleNewPasswordVisibility}
                              >
                                <i
                                  className={`fa ${
                                    showNewPassword ? "fa-eye-slash" : "fa-eye"
                                  }`}
                                ></i>
                              </span>
                            </div>
                            {errors.newPassword && (
                              <small className="text-danger">
                                {errors.newPassword}
                              </small>
                            )}
                          </div>
                          <div className="col-12 col-sm-8 mb-1">
                            <label className="form-label">
                              Retype New Password
                            </label>
                            <div className="input-group">
                              <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                className="form-control"
                                placeholder="Confirm New Password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                              />
                              <span
                                className="input-group-text cursor-pointer"
                                onClick={toggleConfirmPasswordVisibility}
                              >
                                <i
                                  className={`fa ${
                                    showConfirmPassword
                                      ? "fa-eye-slash"
                                      : "fa-eye"
                                  }`}
                                ></i>
                              </span>
                            </div>
                            {errors.confirmPassword && (
                              <small className="text-danger">
                                {errors.confirmPassword}
                              </small>
                            )}
                          </div>
                          <div className="col-12">
                            <button
                              type="submit"
                              className="btn btn-primary me-1 mt-1"
                              disabled={isLoading}
                            >
                              {isLoading ? "Saving..." : "Save changes"}
                            </button>
                            <button
                              type="reset"
                              className="btn btn-outline-secondary mt-1"
                              onClick={handleCancel}
                            >
                              Cancel
                            </button>
                          </div>
                          {errors.general && (
                            <div className="col-12 mt-1">
                              <div className="alert alert-danger">
                                {errors.general}
                              </div>
                            </div>
                          )}
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
      <div className="sidenav-overlay" />
      <div className="drag-target" />
      <ToastContainer
        position="top-right"
        autoClose={1000}
        hideProgressBar
        closeOnClick
        rtl={false}
      />
    </>
  );
}

export default ChangePassword;
