import React, { useEffect, useState } from "react";
import Layout from "../includes/Layout";
import { use } from "react";
import { Link, useNavigate } from "react-router-dom";
const IMAGE_URL = import.meta.env.VITE_BASE_URL;

function ViewProfile() {


  const [user, setUser] = useState();
  const navigate = useNavigate();
  useEffect(() => {
    const getUserprofile = async () => {
      const data = localStorage.getItem("user");
      const response = JSON.parse(data);
      console.log(response)
      setUser(response);
    };
    getUserprofile();
  }, []);

  const previousPage = async () => {
    navigate("/dashboard");
  };


  return (
    <>
      <Layout />
      <div className="app-content content ">
        <div className="content-overlay" />
        <div className="header-navbar-shadow" />
        <div className="content-wrapper container-xxl p-0">
          <div className="content-body">
            <section id="page-account-settings">
              <div className="row">
                <div className="col-md-12">
                  <div className="card">
                    <div className="card-body">
                      <div className="tab-content">
                        <div
                          role="tabpanel"
                          className="tab-pane active"
                          id="account-vertical-general"
                          aria-labelledby="account-pill-general"
                          aria-expanded="true"
                        >
                          <div className="d-flex justify-content-between align-items-center">
                            {/* <a href="#" className=" cursorAuto"> */}
                            <img
                              src={`${IMAGE_URL}/${user?.image}`}
                              id="account-upload-img"
                              className="rounded me-50 object-fit-cover"
                              alt="profile image"
                              height={150}
                              width={160}
                            />
                            {/* </a> */}

                            <Link
                              to="/edit-profile"
                              className="btn btn-primary"
                            >
                              Edit Profile
                            </Link>
                            {/* <Dropdown.Item as={Link} to="/edit-profile">
                                        <User className="" /> Edit Profile
                                    </Dropdown.Item> */}
                          </div>
                          <form className="validate-form mt-2">
                            <div className="row">
                              <div className="col-12 col-sm-6">
                                <div className="mb-1">
                                  <label
                                    className="form-label"
                                    htmlFor="account-username"
                                  >
                                    Username
                                  </label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    id="account-username"
                                    name="username"
                                    placeholder="Username"
                                    value={user?.name}
                                    readOnly
                                  />
                                </div>
                              </div>
                              <div className="col-12 col-sm-6">
                                <div className="mb-1">
                                  <label
                                    className="form-label"
                                    htmlFor="account-e-mail"
                                  >
                                    E-mail
                                  </label>
                                  <input
                                    type="email"
                                    className="form-control"
                                    id="account-e-mail"
                                    name="name"
                                    placeholder="email"
                                    value={user?.email}
                                    readOnly
                                  />
                                </div>
                              </div>
                              <div className="col-12 col-sm-6">
                                <div className="mb-1">
                                  <label
                                    className="form-label"
                                    htmlFor="account-phone"
                                  >
                                    Country Code
                                  </label>
                                  <input
                                    type="number"
                                    className="form-control"
                                    id="account-phone"
                                    name="email"
                                    placeholder="phone"
                                    value={user?.country_code}
                                    readOnly
                                  />
                                </div>
                              </div>
                              <div className="col-12 col-sm-6">
                                <div className="mb-1">
                                  <label
                                    className="form-label"
                                    htmlFor="account-phone"
                                  >
                                    Phone Number
                                  </label>
                                  <input
                                    type="number"
                                    className="form-control"
                                    id="account-phone"
                                    name="email"
                                    placeholder="phone"
                                    value={user?.phone_number}
                                    readOnly
                                  />
                                </div>
                              </div>
                              <div className="col-12 col-sm-6">
                                <div className="mb-1">
                                  <label
                                    className="form-label"
                                    htmlFor="address"
                                  >
                                    Address
                                  </label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    id="address"
                                    name="address"
                                    placeholder="address"
                                    value={user?.location}
                                    readOnly
                                  />
                                </div>
                              </div>


                              <div className="col-12">
                                <button
                                  type="reset"
                                  className="btn btn-outline-secondary mt-2"
                                  onClick={previousPage}
                                >
                                  Back
                                </button>
                              </div>
                            </div>
                          </form>
                        </div>
                      </div>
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
    </>
  );
}

export default ViewProfile;
