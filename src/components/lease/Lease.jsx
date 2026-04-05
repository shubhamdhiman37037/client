import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../includes/Layout";
import { toast, ToastContainer } from "react-toastify";
import getAxiosInstance from "../../utils/axios.config";
import { Edit, Trash2, Plus } from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { get_lease_list } from "../../utils/thunkApis";
import { handleSortChange, calculatePaginationInfo } from "../../utils/common";
import { PaginationComponent, SortableColumnHeader } from "../common/common";
import DeleteConfirmationModal from "../common/common-model/DeleteModel";

function LeaseList() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const leases = useSelector(state => state.common.leases?.data || []);
  const pagination = useSelector(state => state.common.leases || {});
  const leaseLoadingState = useSelector(state => state.common.leaseLoadingState || 'idle');

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const [showModal, setShowModal] = useState(false);
  const [selectedLeaseId, setSelectedLeaseId] = useState(null);
  const [statusLoading, setStatusLoading] = useState({});

  const [sortKey, setSortKey] = useState("id");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    fetchLeases();
  }, [page, perPage, sortKey, sortOrder]);

  const fetchLeases = async () => {
    try {
      setLoading(true);
      const resultAction = await dispatch(get_lease_list({ page, perPage, sortKey, sortOrder }));

      if (get_lease_list.rejected.match(resultAction)) {
        if (page > 1) {
          setPage(1);
        }
      }

      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const handleAddLease = () => {
    navigate("/lease/add");
  };

  const handleEditLease = (leaseId) => {
    navigate(`/lease/edit/${leaseId}`);
  };

  const handleDeleteClick = (leaseId) => {
    setSelectedLeaseId(leaseId);
    setShowModal(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await getAxiosInstance().delete(`/delete_lease/${selectedLeaseId}`);
      toast.success("Lease deleted successfully");
      setShowModal(false);

      if (leases.length === 1 && page > 1) {
        setPage(prev => prev - 1);
      } else {
        fetchLeases();
      }
    } catch (error) {
      toast.error("Failed to delete lease");
      setSelectedLeaseId(null);
      setShowModal(false);
    }
  };

  const handleCancel = () => {
    setShowModal(false);
    setSelectedLeaseId(null);
  };

  const handleLeaseStatusUpdate = async (leaseId, currentStatus) => {
    try {
      setStatusLoading(prev => ({ ...prev, [leaseId]: true }));
      const newStatus = currentStatus === 1 ? 0 : 1;
      await getAxiosInstance().put(`/update_lease_status/${leaseId}`, { status: newStatus });
      toast.success(`Lease ${newStatus === 1 ? 'activated' : 'deactivated'} successfully`);

      fetchLeases();
    } catch (error) {
      toast.error("Failed to update lease status");
    } finally {
      setStatusLoading(prev => ({ ...prev, [leaseId]: false }));
    }
  };

  const onSortChange = (key) => {
    const newSort = handleSortChange(key, sortKey, sortOrder);
    setSortKey(newSort.sortKey);
    setSortOrder(newSort.sortOrder);
    setPage(1);
  };

  const filteredLeases = searchTerm
    ? leases.filter(l => l.name.toLowerCase().includes(searchTerm.toLowerCase()))
    : leases;

  const totalCount = pagination.totalCount || 0;
  const { totalPages, startItem, endItem } = calculatePaginationInfo(page, perPage, totalCount);

  const isEmptyState = !loading && (!filteredLeases || filteredLeases.length === 0);

  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-wrapper container-xxl p-0">
          <div className="content-header row">
            <div className="content-header-right text-end col-md-12 mb-2">
              <button className="btn btn-primary" onClick={handleAddLease}>
                <Plus size={14} className="me-1" />
                Add Lease
              </button>
            </div>
          </div>
          <div className="content-body">
            <section className="app-user-list">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h4 className="card-title">Lease List</h4>
                  <input
                    type="text"
                    className="form-control w-25"
                    placeholder="Search leases..."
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
                          <td colSpan="4" className="text-center py-4">
                            <div className="spinner-border text-primary" role="status"></div>
                          </td>
                        </tr>
                      ) : filteredLeases && filteredLeases.length > 0 ? (
                        filteredLeases.map((lease, index) => (
                          <tr key={lease.id}>
                            <td>{(page - 1) * perPage + index + 1}</td>
                            <td>{lease.name}</td>
                            <td>
                              <button
                                className="btn btn-sm fw-bold text-white"
                                onClick={() => handleLeaseStatusUpdate(lease.id, lease.status)}
                                style={{
                                  backgroundColor: lease.status === 1 ? "#01b201" : "#ff0000",
                                  border: "none",
                                  padding: "10px 14px"
                                }}
                                disabled={statusLoading[lease.id]}
                              >
                                {statusLoading[lease.id] ? (
                                  <span className="spinner-border spinner-border-sm"></span>
                                ) : (
                                  lease.status === 1 ? "Active" : "Inactive"
                                )}
                              </button>
                            </td>
                            <td>
                              <div className="d-flex gap-1">
                                <button
                                  className="btn btn-primary btn-sm"
                                  onClick={() => handleEditLease(lease.id)}
                                >
                                  <Edit size={16} />
                                </button>
                                <button
                                  className="btn btn-danger btn-sm"
                                  onClick={() => handleDeleteClick(lease.id)}
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="text-center py-4">No Leases Found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                {!loading && filteredLeases && filteredLeases.length > 0 && (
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
        message="Are you sure you want to delete this lease?"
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

export default LeaseList;