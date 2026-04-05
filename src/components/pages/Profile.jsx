import React, { useEffect, useState } from "react";
import Layout from "../includes/Layout";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "../../apis/userApis";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import { Upload } from "react-feather";
import { dummyHome } from "../../common/asset-images";
import { get_user_detail } from "../../utils/thunkApis";
const IMAGE_URL = import.meta.env.VITE_BASE_URL;
import { Autocomplete } from '@react-google-maps/api';


function Profile() {
  const [user, setUser] = useState(null);
  const userDetail = useSelector((state) => state?.common?.userDetail);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // useEffect(() => {
  //   const data = localStorage.getItem("user");
  //   if (data) {
  //     setUser(JSON.parse(data));
  //   }
  //   dispatch(get_user_detail(16));
  // }, []);

  useEffect(() => {
    const data = localStorage.getItem("user");
    if (data) {
      const parsedUser = JSON.parse(data);
      setUser({
        ...parsedUser,
        latitude: parseFloat(parsedUser.latitude) || 0,
        longitude: parseFloat(parsedUser.longitude) || 0,
      });
    }
    dispatch(get_user_detail(16));
  }, []);


  const previousPage = () => {
    navigate("/view-profile");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Clear the error for this field when the user types
    setErrors(prev => ({
      ...prev,
      [name]: ""
    }));

    if (name === "country_code") {
      const numericValue = value.replace(/[^0-9]/g, '');
      const limitedValue = numericValue.slice(0, 3);
      setUser(prevUser => ({
        ...prevUser,
        country_code: limitedValue
      }));
    } else if (name === "phone_number") {
      const numericValue = value.replace(/[^0-9]/g, '');
      const limitedValue = numericValue.slice(0, 12);
      setUser(prevUser => ({
        ...prevUser,
        phone_number: limitedValue
      }));
    } else {
      setUser(prevUser => ({
        ...prevUser,
        [name]: value
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const objectUrl = URL.createObjectURL(file);
      setImagePreview(objectUrl);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!user?.name || user.name.trim() === "") {
      newErrors.name = "Name is required";
    }

    if (!user?.country_code || (typeof user.country_code === "string" && user.country_code.trim() === "")) {
      newErrors.country_code = "Country code is required";
    }

    if (!user?.phone_number || (typeof user.phone_number === "string" && user.phone_number.trim() === "")) {
      newErrors.phone_number = "Phone number is required";
    } else if (String(user.phone_number).length < 10) {
      newErrors.phone_number = "Phone number must be at least 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", user.name);
      formData.append("country_code", user.country_code);
      formData.append("phone_number", user.phone_number);
      formData.append("latitude", user.latitude);
      formData.append("longitude", user.longitude);
      formData.append("location", user.location);

      if (imageFile) {
        formData.append("image", imageFile);
      }
      const response = await dispatch(
        updateProfile({ id: user?.id, formData })
      );
      if (response?.payload) {
        toast.success("Profile Updated Successfully");
        setTimeout(() => {
          navigate("/view-profile");
        }, 2000);
        localStorage.setItem("user", JSON.stringify(response.payload));
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update profile");
    }
  };

  const displayImage = () => {
    if (imagePreview) {
      return imagePreview;
    } else if (userDetail?.image) {
      return `${IMAGE_URL}${userDetail.image}`;
    } else {
      return dummyHome;
    }
  };

  const [autocomplete, setAutocomplete] = useState(null);

  const onPlaceChanged = () => {
    if (autocomplete !== null) {
      const place = autocomplete.getPlace();
      const location = place?.geometry?.location;
      const address = place?.formatted_address || place?.name;

      if (location) {
        const lat = location.lat();
        const lng = location.lng();
        setUser((prev) => ({
          ...prev,
          latitude: lat,
          longitude: lng,
          location: address || '',
        }));
      }
    }
  };

  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-wrapper container-xxl p-0">
          <div className="content-body">
            <section id="page-account-settings">
              <div className="row">
                <div className="col-md-12">
                  <div className="card">
                    <div className="card-body">
                      <form
                        className="validate-form mt-2"
                        onSubmit={handleSubmit}
                        noValidate
                      >
                        <div className="d-flex mb-2">
                          <div className="mt-75 ms-1">
                            <a href="#" className="me-25">
                              <img
                                src={displayImage()}
                                id="account-upload-img"
                                className="rounded me-50 w-100 cursorAuto object-fit-cover"
                                alt="profile image"
                                height={160}
                              />
                            </a>
                            <label
                              htmlFor="account-upload"
                              className="btn btn-outline-primary d-flex align-items-center mt-1"
                            >
                              <Upload size={16} className="me-1" />
                              Upload Image
                            </label>
                            <input
                              type="file"
                              id="account-upload"
                              hidden
                              accept="image/*"
                              onChange={handleImageChange}
                            />
                          </div>
                        </div>

                        <div className="row">
                          <div className="col-12 col-sm-6 mb-1">
                            <label
                              className="form-label"
                              htmlFor="account-name"
                            >
                              Name <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                              id="account-name"
                              name="name"
                              value={user?.name || ""}
                              onChange={handleInputChange}
                              required
                            />
                            {errors.name && (
                              <div className="invalid-feedback">{errors.name}</div>
                            )}
                          </div>
                          <div className="col-12 col-sm-6 mb-1">
                            <label
                              className="form-label"
                              htmlFor="account-email"
                            >
                              Email
                            </label>
                            <input
                              type="email"
                              className="form-control"
                              id="account-email"
                              value={user?.email || ""}
                              disabled
                            />
                          </div>
                          <div className="col-12 col-sm-6 mb-1">
                            <label className="form-label" htmlFor="account-cc">
                              Country Code <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className={`form-control ${errors.country_code ? 'is-invalid' : ''}`}
                              id="account-cc"
                              name="country_code"
                              value={user?.country_code || ""}
                              onChange={handleInputChange}
                              maxLength={3}
                              inputMode="numeric"
                              required
                            />
                            {errors.country_code && (
                              <div className="invalid-feedback">{errors.country_code}</div>
                            )}
                          </div>
                          <div className="col-12 col-sm-6 mb-1">
                            <label
                              className="form-label"
                              htmlFor="account-phone"
                            >
                              Phone Number <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className={`form-control ${errors.phone_number ? 'is-invalid' : ''}`}
                              id="account-phone"
                              name="phone_number"
                              value={user?.phone_number || ""}
                              onChange={handleInputChange}
                              maxLength={12}
                              inputMode="numeric"
                              required
                            />
                            {errors.phone_number && (
                              <div className="invalid-feedback">{errors.phone_number}</div>
                            )}
                          </div>
                          <div className="col-12 col-sm-6 mb-1">
                            <label className="form-label" htmlFor="location-search">
                              Location
                            </label>

                            <Autocomplete
                              onLoad={setAutocomplete}
                              onPlaceChanged={onPlaceChanged}
                            >
                              <input
                                type="text"
                                id="location-search"
                                className="form-control"
                                placeholder="Search location"
                                defaultValue={user?.location || ""}
                              />
                            </Autocomplete>

                          </div>


                          <div className="col-12">
                            <button
                              type="submit"
                              className="btn btn-primary mt-2 me-1"
                            >
                              Save changes
                            </button>
                            <button
                              type="button"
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
            </section>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
}

export default Profile;