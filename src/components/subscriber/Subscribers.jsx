import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../includes/Layout";
import { toast, ToastContainer } from "react-toastify";
import getAxiosInstance from "../../utils/axios.config";
import { Eye, Trash2, Plus } from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { get_subscriber_list } from "../../utils/thunkApis";
import { handleSortChange, calculatePaginationInfo } from "../../utils/common";
import { PaginationComponent, SortableColumnHeader } from "../common/common";
import DeleteConfirmationModal from "../common/common-model/DeleteModel";

function Subscribers() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const IMAGE_URL = import.meta.env.VITE_BASE_URL || "";

  const subscribers = useSelector(state => state.common.subscribers?.data || []);
  const pagination = useSelector(state => state.common.subscribers || {});

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const [showModal, setShowModal] = useState(false);
  const [selectedSubscriberId, setSelectedSubscriberId] = useState(null);
  const [statusLoading, setStatusLoading] = useState({});

  const [sortKey, setSortKey] = useState("id");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    fetchSubscribers();
  }, [page, perPage, sortKey, sortOrder]);

  const fetchSubscribers = async () => {
    try {
      setLoading(true);
      const resultAction = await dispatch(get_subscriber_list({ page, perPage, sortKey, sortOrder }));
      if (get_subscriber_list.rejected.match(resultAction)) {
        if (page > 1) {
          setPage(1);
        }
      }

      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const handleAddSubscriber = () => {
    navigate("/subscriber/add");
  };

  const handleViewSubscriber = (subscriberId, role) => {
    let userRole;
    if (role == 1) {
      userRole = "landloard";
    } else if (role == 2) {
      userRole = "users";
    }
    navigate(`/subscriber/subscribers-view/${subscriberId}?type=subscriber&role=${userRole}`);
  };


  const handleDeleteClick = (subscriberId) => {
    setSelectedSubscriberId(subscriberId);
    setShowModal(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await getAxiosInstance().delete(`/deleteSubscriber/${selectedSubscriberId}`);
      toast.success("Subscriber deleted successfully");
      setShowModal(false);
      if (subscribers.length === 1 && page > 1) {
        setPage(prev => prev - 1);
      } else {
        fetchSubscribers();
      }
      fetchSubscribers();
    } catch (error) {
      setSelectedSubscriberId(null);
      setShowModal(false);
      toast.error(error?.response?.data?.message, "Something went wrong");
    }
  };

  const handleCancel = () => {
    setShowModal(false);
    setSelectedSubscriberId(null);
  };

  const handleSubscriberStatusUpdate = async (subscriberId, currentStatus) => {
    try {
      setStatusLoading(prev => ({ ...prev, [subscriberId]: true }));
      const newStatus = currentStatus === 1 ? 0 : 1;
      await getAxiosInstance().put(`/update_subscriber_status/${subscriberId}`, { status: newStatus });
      toast.success(`Subscriber ${newStatus === 1 ? 'activated' : 'deactivated'} successfully`);
      fetchSubscribers();
    } catch (error) {
      toast.error("Failed to update subscriber status");
    } finally {
      setStatusLoading(prev => ({ ...prev, [subscriberId]: false }));
    }
  };

  const onSortChange = (key) => {
    const newSort = handleSortChange(key, sortKey, sortOrder);
    setSortKey(newSort.sortKey);
    setSortOrder(newSort.sortOrder);
    setPage(1);
  };

  // const filteredSubscribers = searchTerm
  //   ? subscribers.filter(s =>
  //     s.userDetail.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //     s.userDetail.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //     s.userDetail.phone_number.toString().includes(searchTerm)
  //   )
  //   : subscribers;

  const filteredSubscribers = searchTerm
    ? subscribers.filter(s =>
      s.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    : subscribers;

  const totalCount = pagination.totalCount || 0;
  const { totalPages, startItem, endItem } = calculatePaginationInfo(page, perPage, totalCount);
  const isEmptyState = !loading && (!filteredSubscribers || filteredSubscribers.length === 0);


  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-wrapper container-xxl p-0">
          <div className="content-body">
            <section className="app-user-list">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h4 className="card-title">Subscribers List</h4>
                  <input
                    type="text"
                    className="form-control w-25"
                    placeholder="Search subscribers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="card-datatable table-responsive pt-0">
                  <table className="table">
                    <thead className="table-light">
                      <tr>
                        <th>Sr No.</th>
                        {/* <SortableColumnHeader
                          columnKey="userDetail.name"
                          columnName="Name"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        /> */}
                        <SortableColumnHeader
                          columnKey="userDetail.email"
                          columnName="Email"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />
                        {/* <th>Image</th>
                        <th>Country Code</th>
                        <th>Phone</th> */}
                        {/* <SortableColumnHeader
                          columnKey="userDetail.status"
                          columnName="Status"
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
                          <td colSpan="8" className="text-center py-4">
                            <div className="spinner-border text-primary" role="status"></div>
                          </td>
                        </tr>
                      ) : filteredSubscribers.length > 0 ? (
                        filteredSubscribers.map((subscriber, index) => (
                          <tr key={subscriber.id}>
                            <td>{(page - 1) * perPage + index + 1}</td>
                            {/* <td>{subscriber.userDetail.name}</td> */}
                            <td>{subscriber.email}</td>
                            {/* <td>
                              <img 
                                src={subscriber.userDetail.image ? `${IMAGE_URL}${subscriber?.userDetail?.image}` : "/assets/images/default-avatar.png"}
                                alt={subscriber.userDetail.name}
                                className="rounded-circle"
                                style={{ width: "40px", height: "40px", objectFit: "cover" }}
                              />
                            </td>
                            <td>+{subscriber.userDetail.country_code}</td>
                            <td>{subscriber.userDetail.phone_number}</td>
                            <td>
                              <button
                                className="btn btn-sm fw-bold text-white"
                                onClick={() => handleSubscriberStatusUpdate(subscriber.id, subscriber.userDetail.status)}
                                style={{
                                  backgroundColor: subscriber.userDetail.status === 1 ? "#01b201" : "#ff0000",
                                  border: "none", 
                                  padding: "10px 14px"
                                }}
                                disabled={statusLoading[subscriber.id]}
                              >
                                {statusLoading[subscriber.id] ? (
                                  <span className="spinner-border spinner-border-sm"></span>
                                ) : (
                                  subscriber.userDetail.status === 1 ? "Active" : "Inactive"
                                )}
                              </button>
                            </td> */}
                            <td>
                              <div className="d-flex gap-1">
                                {/* <button
                                  className="btn btn-info btn-sm"
                                  onClick={() => handleViewSubscriber(subscriber.userId, subscriber?.userDetail?.role)}
                                >
                                  <Eye size={16} />
                                </button> */}
                                <button
                                  className="btn btn-danger btn-sm"
                                  onClick={() => handleDeleteClick(subscriber.id)}
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="8" className="text-center py-4">No Subscribers Found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                {!loading && filteredSubscribers.length > 0 && (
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

export default Subscribers;