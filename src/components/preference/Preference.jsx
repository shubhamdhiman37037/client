import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../includes/Layout";
import { toast, ToastContainer } from "react-toastify";
import getAxiosInstance from "../../utils/axios.config";
import { Edit, Trash2, Plus } from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { get_Preference } from "../../utils/thunkApis";
import { handleSortChange, calculatePaginationInfo } from "../../utils/common";
import { PaginationComponent, SortableColumnHeader } from "../common/common";
import DeleteConfirmationModal from "../common/common-model/DeleteModel";

function Preference() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const prefernces = useSelector(state => state.common.prefernces?.data || []);
  const pagination = useSelector(state => state.common.prefernces || {});

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const [showModal, setShowModal] = useState(false);
  const [selectedPrefernceId, setSelectedPreferenceId] = useState(null);
  const [statusLoading, setStatusLoading] = useState({});

  const [sortKey, setSortKey] = useState("id");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    fetchPrefernces();
  }, [page, perPage, sortKey, sortOrder]);

  const fetchPrefernces = async () => {
    try {
      setLoading(true);
      const resultAction = await dispatch(get_Preference({ page, perPage, sortKey, sortOrder }));
      if (get_Preference.rejected.match(resultAction)) { 
        if (page > 1) {
        setPage(1);
      }
    }
      
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const handleAddPreference = () => {
    navigate("/preference/add");
  };

  const handleEditpreference = (featureId) => {
    navigate(`/preference/edit/${featureId}`);
  };

  const handleDeleteClick = (featureId) => {
    setSelectedPreferenceId(featureId);
    setShowModal(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await getAxiosInstance().delete(`/delete_preference/${selectedPrefernceId}`);
      toast.success("Preference deleted successfully");
      setShowModal(false);
      if (prefernces.length === 1 && page > 1) {
        setPage(prev => prev - 1);
      } else {
        fetchPrefernces();
      }
      fetchPrefernces();
    } catch (error) {
        setSelectedPreferenceId(null);
      setShowModal(false);
    }
  };

  const handleCancel = () => {
    setShowModal(false);
    setSelectedPreferenceId(null);
  };

  const handlePreferncesStatusUpdate = async (featureId, currentStatus) => {
    try {
      setStatusLoading(prev => ({ ...prev, [featureId]: true }));
      const newStatus = currentStatus === 1 ? 0 : 1;
      await getAxiosInstance().put(`/update_preference_status/${featureId}`, { status: newStatus });
      toast.success(`Preference ${newStatus === 1 ? 'activated' : 'deactivated'} successfully`);
      fetchPrefernces();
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

  const filteredPreference = searchTerm
    ? prefernces.filter(f => f.name.toLowerCase().includes(searchTerm.toLowerCase()))
    : prefernces;

  const totalCount = pagination.totalCount || 0;
  const { totalPages, startItem, endItem } = calculatePaginationInfo(page, perPage, totalCount);
  const isEmptyState = !loading && (!filteredPreference || filteredPreference.length === 0);

  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-wrapper container-xxl p-0">
          <div className="content-header row">
            <div className="content-header-right text-end col-md-12 mb-2">
              <button className="btn btn-primary" onClick={handleAddPreference}>
                <Plus size={14} className="me-1" />
                Add Preference
              </button>
            </div>
          </div>
          <div className="content-body">
            <section className="app-user-list">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h4 className="card-title">Preference's List</h4>
                  <input
                    type="text"
                    className="form-control w-25"
                    placeholder="Search features..."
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
                      ) : filteredPreference.length > 0 ? (
                        filteredPreference.map((preference, index) => (
                          <tr key={preference.id}>
                            <td>{(page - 1) * perPage + index + 1}</td>
                            <td>{preference.name}</td>
                            <td>
                              <button
                                className="btn btn-sm fw-bold text-white"
                                onClick={() => handlePreferncesStatusUpdate(preference.id, preference.status)}
                                style={{
                                  backgroundColor: preference.status === 1 ? "#01b201" : "#ff0000",
                                  border: "none",
                                  padding: "10px 14px"
                                }}
                                disabled={statusLoading[preference.id]}
                              >
                                {statusLoading[preference.id] ? (
                                  <span className="spinner-border spinner-border-sm"></span>
                                ) : (
                                    preference.status === 1 ? "Active" : "Inactive"
                                )}
                              </button>
                            </td>
                            <td>
                              <div className="d-flex gap-1">
                                <button
                                  className="btn btn-primary btn-sm"
                                  onClick={() => handleEditpreference(preference.id)}
                                >
                                  <Edit size={16} />
                                </button>
                                <button
                                  className="btn btn-danger btn-sm"
                                  onClick={() => handleDeleteClick(preference.id)}
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center py-4">No Preference Found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                {!loading && filteredPreference.length > 0 && (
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

export default Preference;
