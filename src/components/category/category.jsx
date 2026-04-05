import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../includes/Layout";
import { toast, ToastContainer } from "react-toastify";
import getAxiosInstance from "../../utils/axios.config";
import { Edit, Trash2, Plus } from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { get_categories } from "../../utils/thunkApis";
import { handleSortChange, calculatePaginationInfo } from "../../utils/common";
import { PaginationComponent, SortableColumnHeader } from "../../components/common/common";
import DeleteConfirmationModal from "../../components/common/common-model/DeleteModel";
import { dummyHome } from "../../common/asset-images";

function Category() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const categories = useSelector(state => state.common.categories?.data || []);
  const pagination = useSelector(state => state.common.categories || {});

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const IMAGE_URL = import.meta.env.VITE_BASE_URL || "";

  const [showModal, setShowModal] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [statusLoading, setStatusLoading] = useState({}); // Track status update loading state by category ID

  const [sortKey, setSortKey] = useState("id");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    fetchCategories();
  }, [page, perPage, sortKey, sortOrder]);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const resultAction = await dispatch(get_categories({
        page,
        perPage,
        sortKey,
        sortOrder
      }));
      if (get_categories.rejected.match(resultAction)) {
        if (page > 1) {
          setPage(1);
        }
      }

      setLoading(false);
    } catch (error) {
      toast.error("Failed to fetch categories");
      setLoading(false);
    }
  };

  const onSortChange = (key) => {
    const newSort = handleSortChange(key, sortKey, sortOrder);
    setSortKey(newSort.sortKey);
    setSortOrder(newSort.sortOrder);
    setPage(1);
  };

  const handleAddCategory = () => {
    navigate("/category/add");
  };

  const handleEditCategory = (categoryId) => {
    navigate(`/category/edit/${categoryId}`);
  };

  const handleDeleteClick = (categoryId) => {
    setSelectedCategoryId(categoryId);
    setShowModal(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await getAxiosInstance().delete(`/delete_category/${selectedCategoryId}`);
      toast.success("Category deleted successfully");
      setShowModal(false);
      if (categories.length === 1 && page > 1) {
        setPage(prev => prev - 1);
      } else {
        fetchCategories();
      }
    } catch (error) {
      toast.error("Failed to delete category");
      setShowModal(false);
    }
  };

  const handleCancel = () => {
    setShowModal(false);
    setSelectedCategoryId(null);
  };

  const handleCategoryStatusUpdate = async (categoryId, currentStatus) => {
    try {
      setStatusLoading(prev => ({ ...prev, [categoryId]: true }));
      const newStatus = currentStatus === 1 ? 0 : 1;
      await getAxiosInstance().put(`/update_category_status/${categoryId}`, { status: newStatus });
      toast.success(`Category ${newStatus === 1 ? 'activated' : 'deactivated'} successfully`);
      fetchCategories();
    } catch (error) {
      toast.error("Failed to update category status");
      console.error("Status update error:", error);
    } finally {
      setStatusLoading(prev => ({ ...prev, [categoryId]: false }));
    }
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const handlePerPageChange = (e) => {
    const newPerPage = parseInt(e.target.value);
    setPerPage(newPerPage);
    setPage(1);
  };

  const filteredCategories = searchTerm
    ? categories?.filter(category =>
      category.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    : categories || [];

  const totalCount = pagination.totalCount || 0;
  const { totalPages, startItem, endItem } = calculatePaginationInfo(page, perPage, totalCount);

  const isEmptyState = !loading && (!filteredCategories || filteredCategories.length === 0);

  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-overlay" />
        <div className="header-navbar-shadow" />
        <div className="content-wrapper container-xxl p-0">
          <div className="content-header row">
            <div className="content-header-left col-md-9 col-12 mb-2">
            </div>
            <div className="content-header-right text-md-end col-md-3 col-12 d-md-block">
              <div className="mb-1 breadcrumb-right">
                <button
                  className="btn btn-primary"
                  onClick={handleAddCategory}
                >
                  <Plus size={14} className="me-1" />
                  Add Category
                </button>
              </div>
            </div>
          </div>
          <div className="content-body">
            <section className="app-user-list">
              <div className="card">
                <div className="card-header">
                  <h4 className="card-title">Category's List</h4>
                  <div className="col-md-3" style={{ display: "flex" }}>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search categories .... "
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="card-datatable table-responsive pt-0">
                  <table className="user-list-table table">
                    <thead className="table-light">
                      <tr>
                        <th />
                        <th>Sr No.</th>
                        <SortableColumnHeader
                          columnKey="name"
                          columnName="Name"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />
                        <th>Image</th>
                        <SortableColumnHeader
                          columnKey="status"
                          columnName="Status"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody className="table-light">
                      {loading ? (
                        <tr>
                          <td colSpan="6" className="text-center py-4">
                            <div className="spinner-border text-primary" role="status">
                              <span className="visually-hidden">Loading...</span>
                            </div>
                          </td>
                        </tr>
                      ) : filteredCategories.length > 0 ? (
                        filteredCategories.map((category, index) => (
                          <tr key={category.id}>
                            <th />
                            <td>{(page - 1) * perPage + index + 1}</td>
                            <td>{category.name || ""}</td>
                            <td>
                              <img
                                src={category.image ? `${IMAGE_URL}${category.image}` : dummyHome}
                                style={{ width: "80px", height: "60px", objectFit: "cover" }}
                                alt={category.name}
                              />
                            </td>
                            <td>
                              <button
                                className="btn btn-sm fw-bold text-white"
                                onClick={() => handleCategoryStatusUpdate(category.id, category.status)}
                                title={category.status === 1 ? "Active" : "Inactive"}
                                style={{
                                  padding: "10px 14px",
                                  backgroundColor: category.status === 1 ? "#01b201" : "#ff0000",
                                  border: "none"
                                }}
                                disabled={statusLoading[category.id]}
                              >
                                {statusLoading[category.id] ? (
                                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                ) : (
                                  category.status === 1 ? "Active" : "Inactive"
                                )}
                              </button>
                            </td>
                            <td>
                              <div style={{ display: 'flex', gap: '8px' }}>
                                <button
                                  className="flex items-center gap-1 text-sm font-medium text-white bg-blue-500 rounded hover:bg-blue-600 transition theme-edit"
                                  style={{ margin: "0", border: "0px", background: "#007bff" }}
                                  title="Edit"
                                  onClick={() => handleEditCategory(category.id)}
                                >
                                  <Edit size={16} />
                                </button>
                                <button
                                  className="flex items-center gap-1 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600 transition"
                                  style={{ background: "red", border: "0px" }}
                                  title="Delete"
                                  onClick={() => handleDeleteClick(category.id)}
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="text-center py-4">No Categories Found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {!loading && filteredCategories.length > 0 && (
                  <PaginationComponent
                    currentPage={page}
                    totalPages={totalPages}
                    startItem={startItem}
                    endItem={endItem}
                    totalCount={totalCount}
                    perPage={perPage}
                    onPageChange={handlePageChange}
                    onPerPageChange={handlePerPageChange}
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
        message="Are you sure you want to delete?"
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

export default Category;