import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../includes/Layout";
import { toast, ToastContainer } from "react-toastify";
import getAxiosInstance from "../../utils/axios.config";
import { Edit, Trash2, Plus, Eye, Trash } from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { get_blogs } from "../../utils/thunkApis";
import { handleSortChange, calculatePaginationInfo } from "../../utils/common";
import { PaginationComponent, SortableColumnHeader } from "../common/common";
import DeleteConfirmationModal from "../common/common-model/DeleteModel";
import { dummyHome } from "../../common/asset-images";

function Blogs() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const blogs = useSelector(state => state.common.blogs?.data || []);
  const pagination = useSelector(state => state.common.blogs || {});  
  const IMAGE_URL = import.meta.env.VITE_BASE_URL || "";

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const [showModal, setShowModal] = useState(false);
  const [selectedBlogId, setSelectedBlogId] = useState(null);

  const [sortKey, setSortKey] = useState("id");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    fetchBlogs();
  }, [page, perPage, sortKey, sortOrder]);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const resultAction = await dispatch(get_blogs({ page, perPage, sortKey, sortOrder }));
       if (get_blogs.rejected.match(resultAction)) { 
        if (page > 1) {
        setPage(1);
      }
    }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const handleAddBlog = () => {
    navigate("/blog/add");
  };

  const handleEditBlog = (blogId) => {
    navigate(`/blog/edit/${blogId}`);
  };

  const handleViewBlog = (blogId) => {
    navigate(`/blog/view/${blogId}`);
  };

  const handleDeleteClick = (blogId) => {
    setSelectedBlogId(blogId);
    setShowModal(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await getAxiosInstance().delete(`/delete_blog/${selectedBlogId}`);
      toast.success("Blog deleted successfully");
      setShowModal(false);
      if (blogs.length === 1 && page > 1) {
        setPage(prev => prev - 1);
      } else {
        fetchBlogs();
      }
    } catch (error) {
      toast.error("Failed to delete blog");
      setSelectedBlogId(null);
      setShowModal(false);
    }
  };

  const handleCancel = () => {
    setShowModal(false);
    setSelectedBlogId(null);
  };

  const onSortChange = (key) => {
    const newSort = handleSortChange(key, sortKey, sortOrder);
    setSortKey(newSort.sortKey);
    setSortOrder(newSort.sortOrder);
    setPage(1);
  };

  const filteredBlogs = searchTerm
    ? blogs.filter(blog => 
        blog.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        blog.publisher_name?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : blogs;

  const totalCount = pagination.totalCount || 0;
  const { totalPages, startItem, endItem } = calculatePaginationInfo(page, perPage, totalCount);

  const truncateContent = (content, maxLength = 50) => {
    if (!content) return "";
    return content.length > maxLength ? content.substring(0, maxLength) + "..." : content;
  };

  const isEmptyState = !loading && (!filteredBlogs || filteredBlogs.length === 0);

  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-wrapper container-xxl p-0">
          <div className="content-header row">
            <div className="content-header-left col-md-6 col-12 mb-2">
            </div>
            <div className="content-header-right text-end col-md-6 col-12 mb-2">
              <button className="btn btn-primary" onClick={handleAddBlog}>
                <Plus size={14} className="me-1" />
                Add Blog
              </button>
            </div>
          </div>
          <div className="content-body">
            <section className="app-user-list">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h4 className="card-title">Blog List</h4>
                  <input
                    type="text"
                    className="form-control w-25"
                    placeholder="Search blogs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="card-datatable table-responsive pt-0">
                  <table className="table">
                    <thead className="table-light">
                      <tr>
                        <th>Sr No.</th>
                        <SortableColumnHeader
                          columnKey="title"
                          columnName="Title"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />
                        <th>Content</th>
                        <th>Image</th>
                        {/* <SortableColumnHeader
                          columnKey="publisher_name"
                          columnName="Publisher"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        /> */}
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loading ? (
                        <tr>
                          <td colSpan="7" className="text-center py-4">
                            <div className="spinner-border text-primary" role="status"></div>
                          </td>
                        </tr>
                      ) : filteredBlogs.length > 0 ? (
                        filteredBlogs.map((blog, index) => (
                          <tr key={blog.id}>
                            <td>{(page - 1) * perPage + index + 1}</td>
                            <td>{blog.title}</td>
                            <td>{truncateContent(blog.content)}</td>
                            <td>
                              {blog?.image && (
                                <img 
                                  src={blog?.image ? `${IMAGE_URL}${blog?.image}` : dummyHome}
                                  alt={blog.title} 
                                  style={{ width: '80px', height: '60px', objectFit: 'cover' }}
                                />
                              )}
                            </td>
                            {/* <td>{blog.publisher_name}</td> */}
                            <td>
                              <div className="d-flex gap-1">
                                <button
                                  className="btn btn-info btn-sm"
                                  onClick={() => handleViewBlog(blog.id)}
                                >
                                  <Eye size={16} />
                                </button>
                                <button
                                  className="btn btn-primary btn-sm"
                                  onClick={() => handleEditBlog(blog.id)}
                                >
                                  <Edit size={16} />
                                </button>
                                <button 
                                    className="flex items-center gap-1 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600 transition"
                                    style={{ background: "red", border: "0px" }} 
                                    title="Delete"
                                    onClick={() => handleDeleteClick(blog.id)}
                                >
                                    <Trash size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="7" className="text-center py-4">No Blogs Found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                {!loading && filteredBlogs.length > 0 && (
                  <PaginationComponent
                    currentPage={page}
                    totalPages={totalPages}
                    startItem={startItem}
                    endItem={endItem}
                    totalCount={totalCount}
                    perPage={perPage}
                    onPageChange={setPage}
                    onPerPageChange={(e) => {
                      setPerPage(parseInt(e.target.value));
                      setPage(1);
                    }}
                  />
                )}
              </div>
            </section>
          </div>
        </div>
      </div>

      <DeleteConfirmationModal 
        isOpen={showModal}
        onClose={handleCancel}
        onConfirm={handleConfirmDelete}
        title="Confirm Delete"
        message="Are you sure you want to delete this blog?"
        confirmButtonText="Delete"
        cancelButtonText="Cancel"
      />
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

export default Blogs;