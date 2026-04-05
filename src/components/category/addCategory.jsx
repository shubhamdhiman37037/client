import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../includes/Layout";
import { toast, ToastContainer } from "react-toastify";
import getAxiosInstance from "../../utils/axios.config";
import { Upload } from "react-feather";
import { categoryFormValidations } from "../../validation/validations";
import { getEmptyFields } from "get_input_empty_fields";
import OnChangeInput from "onchangeinput";
import { useDispatch, useSelector } from "react-redux";
import { get_categories, get_category_by_id } from "../../utils/thunkApis";

function AddCategory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const is_edit = Boolean(id);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(is_edit);
  const IMAGE_URL = import.meta.env.VITE_BASE_URL || "";

  const dispatch = useDispatch();
  const categories = useSelector(state => state.common.category);

  const { values, errors, handleChange, setErrors, setValues } = OnChangeInput(
    {
      name: "",
      image: null,
    },
    categoryFormValidations
  );

  const [imagePreview, setImagePreview] = useState("");
  const [hasExistingImage, setHasExistingImage] = useState(false);
  const [existingImagePath, setExistingImagePath] = useState("");

  const fetchCategory = async () => {
    if (is_edit && id) {
      try {
        setInitialLoading(true);
        const categoryData = categories?.find(category => category.id === parseInt(id));

        if (categoryData) {
          populateCategoryData(categoryData);
        } else {
          const response = await getAxiosInstance().get(`/category_by_id/${id}`);
          const fetchedCategoryData = response?.data?.body;
          if (fetchedCategoryData) {
            populateCategoryData(fetchedCategoryData);
          }
        }

        setInitialLoading(false);
      } catch (error) {
        setInitialLoading(false);
      }
    }
  };

  const populateCategoryData = (categoryData) => {
    setValues(prev => ({
      ...prev,
      name: categoryData.name || "",
    }));

    if (categoryData.image) {
      setImagePreview(`${IMAGE_URL}${categoryData.image}`);
      setExistingImagePath(categoryData.image);
      setHasExistingImage(true);
    }
  };

  useEffect(() => {
    if (is_edit) {
      dispatch(get_category_by_id());
    }
  }, []);

  useEffect(() => {
    fetchCategory();
  }, [is_edit, id, categories]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error("Please select a valid image file.");
        return;
      }

      if (file.size > 20 * 1024 * 1024) {
        toast.error("Image size must be less than 20 MB.");
        return;
      }

      setImagePreview(URL.createObjectURL(file));
      handleChange({
        target: {
          name: "image",
          value: file,
        },
      });
      setHasExistingImage(false);
    }
  };


  const validateForm = () => {
    const fieldLabels = {
      name: "Category Name",
      image: "Category Image",
    };

    let newErrors = {};
    let isValid = true;

    const emptyFields = getEmptyFields(values);

    emptyFields.forEach((field) => {
      if (field === 'image' && is_edit && hasExistingImage) {
        return;
      }

      const fieldLabel = fieldLabels[field] || field.charAt(0).toUpperCase() + field.slice(1);
      newErrors[field] = `${fieldLabel} is required`;
      isValid = false;
    });

    if (values.name && categoryFormValidations.name.pattern) {
      if (!categoryFormValidations.name.pattern.test(values.name)) {
        newErrors.name = categoryFormValidations.name.errorMessage.patternMsg;
        isValid = false;
      }
    }

    if (values.name && values.name.length > 20) {
      newErrors.name = "Category name must be 20 characters or less";
      isValid = false;
    }

    if (!is_edit && !values.image && !hasExistingImage) {
      newErrors.image = "Category Image is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (!validateForm()) {
        setLoading(false);
        return;
      }

      const formData = new FormData();
      formData.append("name", values.name);

      if (values.image) {
        formData.append("image", values.image);
      } else if (is_edit && hasExistingImage) {
        formData.append("image", existingImagePath);
      }

      let response;
      if (is_edit) {
        response = await getAxiosInstance().put(
          `/update_category/${id}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        toast.success("Category updated successfully");
        dispatch(get_categories());
      } else {
        response = await getAxiosInstance().post("/add_category", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        toast.success("Category added successfully");
      }

      setTimeout(() => {
        setLoading(false);
        navigate("/category");
      }, 1000);
    } catch (error) {
      const errorMessage = error.response?.data?.message || `Failed to ${is_edit ? "update" : "add"} category`;
      toast.error(errorMessage);
      setLoading(false);
    }
  };

  const validateNameOnChange = (e) => {
    handleChange(e);

    if (e.target.value) {
      if (categoryFormValidations.name.pattern &&
        !categoryFormValidations.name.pattern.test(e.target.value)) {
        setErrors(prev => ({
          ...prev,
          name: categoryFormValidations.name.errorMessage.patternMsg
        }));
      } else {
        setErrors(prev => ({
          ...prev,
          name: undefined
        }));
      }
    } else {
      setErrors(prev => ({
        ...prev,
        name: "Category Name is required"
      }));
    }
  };

  const handleCancel = () => {
    navigate("/category");
  };

  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-overlay" />
        <div className="header-navbar-shadow" />
        <div className="content-wrapper container-xxl p-0">
          <div className="content-header row">
            <div className="content-header-left col-md-9 col-12 mb-2">
              <div className="row breadcrumbs-top">
                <div className="col-12">
                  <h2 className="content-header-title float-start mb-0 border-0">
                    {is_edit ? "Edit Category" : "Add Category"}
                  </h2>
                </div>
              </div>
            </div>
          </div>
          <div className="content-body">
            <section>
              <div className="row">
                <div className="col-md-12">
                  <div className="card">
                    <div className="card-body">
                      {initialLoading ? (
                        <div className="d-flex justify-content-center p-5">
                          <div
                            className="spinner-border text-primary"
                            role="status"
                          >
                            <span className="visually-hidden">Loading category data...</span>
                          </div>
                        </div>
                      ) : (
                        <form onSubmit={handleSubmit}>
                          <div className="mb-4">
                            <label className="form-label" htmlFor="image">
                              Category Image{" "}
                              {!is_edit && (
                                <span className="text-danger">*</span>
                              )}
                            </label>
                            <div className="d-flex flex-column">
                              <div className="mb-2">
                                {imagePreview && (
                                  <div className="mb-2">
                                    <img
                                      src={imagePreview}
                                      alt="Image Preview"
                                      style={{
                                        width: "180px",
                                        height: "180px",
                                        objectFit: "cover",
                                      }}
                                      className="border rounded"
                                    />
                                  </div>
                                )}
                              </div>
                              <div className="d-flex align-items-center">
                                <div className="file-input d-flex align-items-center">
                                  <input
                                    type="file"
                                    id="image"
                                    accept="image/*"
                                    className="d-none"
                                    onChange={handleFileChange}
                                  />
                                  <label
                                    htmlFor="image"
                                    className="btn btn-outline-primary d-flex align-items-center"
                                  >
                                    <Upload size={16} className="me-2" />
                                    {is_edit ? "Change Image" : "Upload Image"}
                                  </label>
                                </div>
                              </div>
                              {errors.image && (
                                <span className="text-danger">
                                  {errors.image}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="mb-4">
                            <label className="form-label" htmlFor="name">
                              Category Name{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              id="name"
                              name="name"
                              value={values.name}
                              onChange={validateNameOnChange}
                              className="form-control"
                              placeholder="Enter category name"
                              maxLength={30}
                            />
                            {errors.name && (
                              <span className="text-danger">{errors.name}</span>
                            )}
                          </div>

                          <div className="d-flex justify-content-end mt-4">
                            <button
                              type="button"
                              onClick={handleCancel}
                              className="btn btn-outline-secondary me-2"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="btn btn-primary"
                              disabled={loading}
                            >
                              {loading && (
                                <span
                                  className="spinner-border spinner-border-sm me-1"
                                  role="status"
                                  aria-hidden="true"
                                ></span>
                              )}
                              {is_edit ? "Update" : "Add"} Category
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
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

export default AddCategory;