import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../includes/Layout";
import { toast, ToastContainer } from "react-toastify";
import getAxiosInstance from "../../utils/axios.config";
import { useDispatch, useSelector } from "react-redux";
import { get_blog_by_id } from "../../utils/thunkApis";
import { dummyHome } from "../../common/asset-images";

function ViewBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const IMAGE_URL = import.meta.env.VITE_BASE_URL || "";

  const dispatch = useDispatch();
  const blogs = useSelector((state) => state.common.blogs?.data);

  const [loading, setLoading] = useState(true);
  const [blogData, setBlogData] = useState({
    title: "",
    content: "",
    image: "",
    publisher_name: "",
    publisher_image: ""
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [publisherImagePreview, setPublisherImagePreview] = useState(null);

  useEffect(() => {
    dispatch(get_blog_by_id(id));
    fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    if (id) {
      try {
        setLoading(true);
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
        setLoading(false);
      } catch (err) {
        toast.error("Failed to fetch blog details");
        setLoading(false);
      }
    }
  };

  const populateBlogData = (data) => {
    setBlogData({
      title: data.title || "",
      content: data.content || "",
      image: data.image || "",
      publisher_name: data.publisher_name || "",
      publisher_image: data.publisher_image || ""
    });

    if (data.image) {
      setImagePreview(`${IMAGE_URL}${data.image}`);
    }

    if (data.publisher_image) {
      setPublisherImagePreview(`${IMAGE_URL}${data.publisher_image}`);
    }
  };

  const handleBack = () => {
    navigate("/blog");
  };

  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-wrapper container-xxl p-0">
          <div className="content-header row mb-2">
            <div className="col-12">
              <h2>View Blog</h2>
            </div>
          </div>
          <div className="content-body">
            <section>
              <div className="row">
                <div className="col-md-12">
                  <div className="card">
                    <div className="card-body">
                      {loading ? (
                        <div className="text-center py-5">
                          <div className="spinner-border text-primary" role="status" />
                        </div>
                      ) : (
                        <div className="row">
                          <div className="col-md-6 mb-4">
                            <label className="form-label">Blog Image</label>
                            <div className="mt-2 mb-2">
                              <img
                                src={imagePreview || dummyHome}
                                alt="Blog preview"
                                style={{ width: "180px", height: "180px", objectFit: "cover" }}
                                className="img-thumbnail"
                              />
                            </div>
                          </div>

                          <div className="col-md-6 mb-4">
                            <label className="form-label">Publisher Image</label>
                            {publisherImagePreview ? (
                              <div className="mt-2 mb-2">
                                <img
                                  src={publisherImagePreview}
                                  alt="Publisher preview"
                                  style={{ width: "180px", height: "180px", objectFit: "cover" }}
                                  className="img-thumbnail"
                                />
                              </div>
                            ) : (
                              <div className="mt-2 text-muted">No publisher image available</div>
                            )}
                          </div>

                          <div className="col-md-6 mb-4">
                            <label className="form-label">Blog Title</label>
                            <input
                              type="text"
                              value={blogData.title}
                              className="form-control"
                              disabled
                            />
                          </div>

                          <div className="col-md-6 mb-4">
                            <label className="form-label">Publisher Name</label>
                            <input
                              type="text"
                              value={blogData.publisher_name || "Not specified"}
                              className="form-control"
                              disabled
                            />
                          </div>

                          <div className="col-md-12 mb-4">
                            <label className="form-label">Blog Content</label>
                            <textarea
                              value={blogData.content}
                              className="form-control"
                              rows={10}
                              disabled
                            />
                          </div>

                          <div className="d-flex justify-content-end mt-4">
                            <button
                              type="button"
                              onClick={handleBack}
                              className="btn btn-primary"
                            >
                              Back to List
                            </button>
                          </div>
                        </div>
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

export default ViewBlog;