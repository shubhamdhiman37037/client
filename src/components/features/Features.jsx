import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../includes/Layout";
import { toast, ToastContainer } from "react-toastify";
import getAxiosInstance from "../../utils/axios.config";
import { Edit, Trash2, Plus } from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { get_features } from "../../utils/thunkApis";
import { handleSortChange, calculatePaginationInfo } from "../../utils/common";
import { PaginationComponent, SortableColumnHeader } from "../common/common";
import DeleteConfirmationModal from "../common/common-model/DeleteModel";

function Feature() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const features = useSelector(state => state.common.features?.data || []);
  const pagination = useSelector(state => state.common.features || {});

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const [showModal, setShowModal] = useState(false);
  const [selectedFeatureId, setSelectedFeatureId] = useState(null);
  const [statusLoading, setStatusLoading] = useState({});

  const [sortKey, setSortKey] = useState("id");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    fetchFeatures();
  }, [page, perPage, sortKey, sortOrder]);

  const fetchFeatures = async () => {
    try {
      setLoading(true);
      const resultAction = await dispatch(get_features({ page, perPage, sortKey, sortOrder }));
      if (get_features.rejected.match(resultAction)) {
        if (page > 1) {
          setPage(1);
        }
      }

      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const handleAddFeature = () => {
    navigate("/feature/add");
  };

  const handleEditFeature = (featureId) => {
    navigate(`/feature/edit/${featureId}`);
  };

  const handleDeleteClick = (featureId) => {
    setSelectedFeatureId(featureId);
    setShowModal(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await getAxiosInstance().delete(`/delete_feature/${selectedFeatureId}`);
      toast.success("Amenity deleted successfully");
      setShowModal(false);
      if (features.length === 1 && page > 1) {
        setPage(prev => prev - 1);
      } else {
        fetchFeatures();
      }
      fetchFeatures();
    } catch (error) {
      setSelectedFeatureId(null);
      setShowModal(false);
    }
  };

  const handleCancel = () => {
    setShowModal(false);
    setSelectedFeatureId(null);
  };

  const handleFeatureStatusUpdate = async (featureId, currentStatus) => {
    try {
      setStatusLoading(prev => ({ ...prev, [featureId]: true }));
      const newStatus = currentStatus === 1 ? 0 : 1;
      await getAxiosInstance().put(`/update_feature_status/${featureId}`, { status: newStatus });
      toast.success(`Feature ${newStatus === 1 ? 'activated' : 'deactivated'} successfully`);
      fetchFeatures();
    } catch (error) {
      toast.error("Failed to update feature status");
    } finally {
      setStatusLoading(prev => ({ ...prev, [featureId]: false }));
    }
  };

  const onSortChange = (key) => {
    const newSort = handleSortChange(key, sortKey, sortOrder);
    setSortKey(newSort.sortKey);
    setSortOrder(newSort.sortOrder);
    setPage(1);
  };

  const filteredFeatures = searchTerm
    ? features.filter(f => f.name.toLowerCase().includes(searchTerm.toLowerCase()))
    : features;

  const totalCount = pagination.totalCount || 0;
  const { totalPages, startItem, endItem } = calculatePaginationInfo(page, perPage, totalCount);
  const isEmptyState = !loading && (!filteredFeatures || filteredFeatures.length === 0);

  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-wrapper container-xxl p-0">
          <div className="content-header row">
            <div className="content-header-right text-end col-md-12 mb-2">
              <button className="btn btn-primary" onClick={handleAddFeature}>
                <Plus size={14} className="me-1" />
                Add Amenity
              </button>
            </div>
          </div>
          <div className="content-body">
            <section className="app-user-list">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h4 className="card-title">Amenities's List</h4>
                  <input
                    type="text"
                    className="form-control w-25"
                    placeholder="Search amenities..."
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
                          columnKey="name"
                          columnName="Name"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />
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
                    <tbody>
                      {loading ? (
                        <tr>
                          <td colSpan="5" className="text-center py-4">
                            <div className="spinner-border text-primary" role="status"></div>
                          </td>
                        </tr>
                      ) : filteredFeatures.length > 0 ? (
                        filteredFeatures.map((feature, index) => (
                          <tr key={feature.id}>
                            <td>{(page - 1) * perPage + index + 1}</td>
                            <td>{feature.name}</td>
                            <td>
                              <button
                                className="btn btn-sm fw-bold text-white"
                                onClick={() => handleFeatureStatusUpdate(feature.id, feature.status)}
                                style={{
                                  backgroundColor: feature.status === 1 ? "#01b201" : "#ff0000",
                                  border: "none",
                                  padding: "10px 14px"
                                }}
                                disabled={statusLoading[feature.id]}
                              >
                                {statusLoading[feature.id] ? (
                                  <span className="spinner-border spinner-border-sm"></span>
                                ) : (
                                  feature.status === 1 ? "Active" : "Inactive"
                                )}
                              </button>
                            </td>
                            <td>
                              <div className="d-flex gap-1">
                                <button
                                  className="btn btn-primary btn-sm"
                                  onClick={() => handleEditFeature(feature.id)}
                                >
                                  <Edit size={16} />
                                </button>
                                <button
                                  className="btn btn-danger btn-sm"
                                  onClick={() => handleDeleteClick(feature.id)}
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center py-4">No Features Found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                {!loading && filteredFeatures.length > 0 && (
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

export default Feature;
