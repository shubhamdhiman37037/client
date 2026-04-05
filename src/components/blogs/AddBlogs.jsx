import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../includes/Layout";
import { toast, ToastContainer } from "react-toastify";
import getAxiosInstance from "../../utils/axios.config";
import { getEmptyFields } from "get_input_empty_fields";
import OnChangeInput from "onchangeinput";
import { useDispatch, useSelector } from "react-redux";
import { get_blogs, get_blog_by_id } from "../../utils/thunkApis";
import { blogFormValidations } from "../../validation/validations";
import { dummyHome } from "../../common/asset-images";

function AddBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const is_edit = Boolean(id);
  const IMAGE_URL = import.meta.env.VITE_BASE_URL || "";

  const dispatch = useDispatch();
  const blogs = useSelector((state) => state.common.blogs?.data);

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(is_edit);
  const [imagePreview, setImagePreview] = useState(null);
  const [publisherImagePreview, setPublisherImagePreview] = useState(null);
  const [originalBlogData, setOriginalBlogData] = useState({});
  
  const [removePublisherImage, setRemovePublisherImage] = useState(false);
  const [imageExists, setImageExists] = useState(false);

  const { values, errors, handleChange, setErrors, setValues } = OnChangeInput(
    {
      title: "",
      content: "",
      image: "",
      publisher_name: "",
      publisher_image: "",
    },
    blogFormValidations
  );

  const fetchBlog = async () => {
    if (is_edit && id) {
      try {
        setInitialLoading(true);
        const blog = blogs?.find((b) => b.id === parseInt(id));
        if (blog) {
          populateBlogData(blog);
        } else {
          const res = await getAxiosInstance().get(`/blog_by_id/${id}`);
          const data = res?.data?.body;
          if (data) {
            populateBlogData(data);
          }
        }
        setInitialLoading(false);
      } catch (err) {
        toast.error("Failed to fetch blog details");
        setInitialLoading(false);
      }
    }
  };

  const populateBlogData = (data) => {
    setOriginalBlogData({
      title: data.title || "",
      content: data.content || "",
      image: data.image || "",
      publisher_name: data.publisher_name || "",
      publisher_image: data.publisher_image || ""
    });

    setValues({
      title: data.title || "",
      content: data.content || "",
      image: data.image || "",
      publisher_name: data.publisher_name || "",
      publisher_image: data.publisher_image || "",
    });

    if (data.image) {
      setImagePreview(`${IMAGE_URL}${data.image}`);
      setImageExists(true);
    }

    if (data.publisher_image) {
      setPublisherImagePreview(`${IMAGE_URL}${data.publisher_image}`);
    }
  };

  useEffect(() => {
    if (is_edit) {
      dispatch(get_blog_by_id(id));
    }
  }, []);

  useEffect(() => {
    fetchBlog();
  }, [is_edit, id, blogs]);

  const validateForm = () => {
    const fieldLabels = {
      title: "Blog Title",
      content: "Blog Content",
      image: "Blog Image"
    };

    let isValid = true;
    const newErrors = {};
    const requiredFields = ["title", "content"];

    if (!is_edit && (!values.image || !(values.image instanceof File))) {
      requiredFields.push("image");
    }

    const emptyFields = getEmptyFields(values, requiredFields);
    emptyFields.forEach((field) => {
      newErrors[field] = `${fieldLabels[field] || field} is required`;
      isValid = false;
    });

    if (values.title && blogFormValidations.title?.pattern) {
      if (!blogFormValidations.title.pattern.test(values.title)) {
        newErrors.title = blogFormValidations.title.errorMessage.patternMsg;
        isValid = false;
      }
    }

    if (is_edit && !imageExists && (!values.image || !(values.image instanceof File))) {
      newErrors.image = "Blog Image is required";
      isValid = false;
    }

    if ((values.publisher_name === '' || values.publisher_image === '')) {
      isValid = true;
    }
    setErrors(newErrors);
    return isValid;
  };

  const handleTitleChange = (e) => {
    handleChange(e);
    if (e.target.value) {
      if (
        blogFormValidations.title?.pattern &&
        !blogFormValidations.title.pattern.test(e.target.value)
      ) {
        setErrors((prev) => ({
          ...prev,
          title: blogFormValidations.title.errorMessage.patternMsg,
        }));
      } else {
        setErrors((prev) => ({ ...prev, title: undefined }));
      }
    } else {
      setErrors((prev) => ({ ...prev, title: "Blog Title is required" }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setValues(prev => ({
          ...prev,
          image: file
        }));
        setImageExists(true);
      };
      reader.readAsDataURL(file);
      setErrors(prev => ({ ...prev, image: undefined }));
    }
  };

  const handlePublisherImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPublisherImagePreview(reader.result);
        setValues(prev => ({
          ...prev,
          publisher_image: file
        }));
        setRemovePublisherImage(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePublisherImage = () => {
    setPublisherImagePreview(null);
    setValues(prev => ({
      ...prev,
      publisher_image: ""
    }));
    setRemovePublisherImage(true);
    document.getElementById("publisher_image").value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("title", values.title);
      formData.append("content", values.content);

      if (!is_edit) {
        if (values.image instanceof File) {
          formData.append("image", values.image);
        }
      }
      else {
        if (values.image instanceof File) {
          formData.append("image", values.image);
        } else if (originalBlogData.image) {
          formData.append("image  ", originalBlogData.image);
        }

        if (values.publisher_name?.trim() !== "") {
          formData.append("publisher_name", values.publisher_name);
        } else if (originalBlogData.publisher_name?.trim() !== "") {
          formData.append("publisher_name", "");
        }

        if (values.publisher_image instanceof File) {
          formData.append("publisher_image", values.publisher_image);
        } else if (originalBlogData.publisher_image && !removePublisherImage) {
          formData.append("publisher_image", originalBlogData.publisher_image);
        }
      }

      if (!is_edit) {
        if (values.publisher_name?.trim() !== "") {
          formData.append("publisher_name", values.publisher_name);
        }

        if (values.publisher_image instanceof File) {
          formData.append("publisher_image", values.publisher_image);
        }
      }

      if (is_edit) {
        await getAxiosInstance().put(`/update_blog/${id}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
        toast.success("Blog updated successfully");
      } else {
        await getAxiosInstance().post("/add_blog", formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
        toast.success("Blog added successfully");
      }

      dispatch(get_blogs());

      setTimeout(() => {
        setLoading(false);
        navigate("/blog");
      }, 500);
    } catch (err) {
      const message = err?.response?.data?.message || `Failed to ${is_edit ? "update" : "add"} blog`;
      toast.error(message);
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/blog");
  };

  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-wrapper container-xxl p-0">
          <div className="content-header row mb-2">
            <div className="col-12">
              <h2>{is_edit ? "Edit Blog" : "Add Blog"}</h2>
            </div>
          </div>
          <div className="content-body">
            <section>
              <div className="row">
                <div className="col-md-12">
                  <div className="card">
                    <div className="card-body">
                      {initialLoading ? (
                        <div className="text-center py-5">
                          <div className="spinner-border text-primary" role="status" />
                        </div>
                      ) : (
                        <form onSubmit={handleSubmit}>
                          <div className="row">

                            <div className="col-md-6 mb-4">
                              <label className="form-label" htmlFor="image">
                                Blog Image {<span className="text-danger">*</span>}
                              </label>
                              {imagePreview && (
                                <div className="mt-2 mb-2">
                                  <img
                                    src={imagePreview}
                                    alt="Blog preview"
                                    style={{ width: "180px", height: "180px", objectFit: "cover" }}
                                  />
                                </div>
                              )}
                              <input
                                type="file"
                                id="image"
                                name="image"
                                onChange={handleImageChange}
                                className="form-control"
                                accept="image/*"
                              />
                              {errors.image && (
                                <span className="text-danger">{errors.image}</span>
                              )}
                            </div>

                            <div className="col-md-6 mb-4">
                              <label className="form-label" htmlFor="publisher_image">
                                Publisher Image (Optional)
                              </label>
                              {publisherImagePreview && (
                                <div className="mt-2 mb-2 position-relative">
                                  <img
                                    src={publisherImagePreview}
                                    alt="Publisher preview"
                                    style={{ width: "180px", height: "180px", objectFit: "cover" }}
                                  />
                                  <button
                                    type="button"
                                    className="btn btn-sm btn-danger position-absolute cross-btn"
                                    onClick={handleRemovePublisherImage}
                                  >
                                    <i className="fas fa-times" style={{ color: "white", fontSize: "12px" }}></i>
                                  </button>
                                </div>
                              )}
                              <input
                                type="file"
                                id="publisher_image"
                                name="publisher_image"
                                onChange={handlePublisherImageChange}
                                className="form-control"
                                accept="image/*"
                              />
                            </div>
                            <div className="col-md-6 mb-4">
                              <label className="form-label" htmlFor="title">
                                Blog Title <span className="text-danger">*</span>
                              </label>
                              <input
                                type="text"
                                id="title"
                                name="title"
                                value={values.title}
                                onChange={handleTitleChange}
                                className="form-control"
                                placeholder="Enter blog title"
                                maxLength={100}
                              />
                              {errors.title && (
                                <span className="text-danger">{errors.title}</span>
                              )}
                            </div>

                            <div className="col-md-6 mb-4">
                              <label className="form-label" htmlFor="publisher_name">
                                Publisher Name (Optional)
                              </label>
                              <input
                                type="text"
                                id="publisher_name"
                                name="publisher_name"
                                value={values.publisher_name}
                                onChange={handleChange}
                                className="form-control"
                                placeholder="Enter publisher name (optional)"
                                maxLength={50}
                              />
                            </div>

                            <div className="col-md-12 mb-4">
                              <label className="form-label" htmlFor="content">
                                Blog Content <span className="text-danger">*</span>
                              </label>
                              <textarea
                                id="content"
                                name="content"
                                value={values.content}
                                onChange={handleChange}
                                className="form-control"
                                placeholder="Enter blog content"
                                rows={6}
                              />
                              {errors.content && (
                                <span className="text-danger">{errors.content}</span>
                              )}
                            </div>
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
                                <span className="spinner-border spinner-border-sm me-1" role="status" />
                              )}
                              {is_edit ? "Update" : "Add"} Blog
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

export default AddBlog;