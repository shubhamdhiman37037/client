import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../includes/Layout";
import { toast, ToastContainer } from "react-toastify";
import getAxiosInstance from "../../utils/axios.config";
import { Edit, Trash2, Plus, Eye, Trash } from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { get_faq_list } from "../../utils/thunkApis";
import { handleSortChange, calculatePaginationInfo } from "../../utils/common";
import { PaginationComponent, SortableColumnHeader } from "../common/common";
import DeleteConfirmationModal from "../common/common-model/DeleteModel";

function FAQs() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const faqs = useSelector(state => state.common.faqs?.data || []);
  const pagination = useSelector(state => state.common.faqs || {});

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const [showModal, setShowModal] = useState(false);
  const [selectedFaqId, setSelectedFaqId] = useState(null);

  const [sortKey, setSortKey] = useState("id");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    fetchFAQs();
  }, [page, perPage, sortKey, sortOrder]);

  const fetchFAQs = async () => {
    try {
      setLoading(true);
      const resultAction = await dispatch(get_faq_list({ page, perPage, sortKey, sortOrder }));
       if (get_faq_list.rejected.match(resultAction)) {
              if (page > 1) {
                setPage(1);
              }
            }
            setLoading(false);
    } catch (error) {
      toast.dismiss();
      toast.error("Failed to fetch FAQs");
      setLoading(false);
    }
  };

  const handleAddFAQ = () => {
    navigate("/faq/add");
  };

  const handleEditFAQ = (faqId) => {
    navigate(`/faq/edit/${faqId}`);
  };

  const handleViewFAQ = (faqId) => {
    navigate(`/faq/view/${faqId}`);
  };

  const handleDeleteClick = (faqId) => {
    setSelectedFaqId(faqId);
    setShowModal(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await getAxiosInstance().delete(`/delete_faq/${selectedFaqId}`);
      toast.dismiss();
      toast.success("FAQ deleted successfully");
      setShowModal(false);
      if (faqs.length === 1 && page > 1) {
        setPage(prev => prev - 1);
      } else {
        fetchFAQs();
      }
    } catch (error) {
      toast.dismiss();
      toast.error("Failed to delete FAQ");
      setSelectedFaqId(null);
      setShowModal(false);
    }
  };

  const handleCancel = () => {
    setShowModal(false);
    setSelectedFaqId(null);
  };

  const onSortChange = (key) => {
    const newSort = handleSortChange(key, sortKey, sortOrder);
    setSortKey(newSort.sortKey);
    setSortOrder(newSort.sortOrder);
    setPage(1);
  };

  const filteredFAQs = searchTerm
    ? faqs.filter(faq => 
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : faqs;

  const totalCount = pagination.totalCount || 0;
  const { totalPages, startItem, endItem } = calculatePaginationInfo(page, perPage, totalCount);

  const truncateText = (text, maxLength = 100) => {
    if (!text) return "";
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };

  const isEmptyState = !loading && (!filteredFAQs || filteredFAQs.length === 0);

  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-wrapper container-xxl p-0">
          <div className="content-header row">
            <div className="content-header-left col-md-6 col-12 mb-2">
            </div>
            <div className="content-header-right text-end col-md-6 col-12 mb-2">
              <button className="btn btn-primary" onClick={handleAddFAQ}>
                <Plus size={14} className="me-1" />
                Add FAQ
              </button>
            </div>
          </div>
          <div className="content-body">
            <section className="app-user-list">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h4 className="card-title">FAQ List</h4>
                  <input
                    type="text"
                    className="form-control w-25"
                    placeholder="Search FAQs..."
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
                          columnKey="question"
                          columnName="Question"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />
                        <th>Answer</th>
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
                      ) : filteredFAQs.length > 0 ? (
                        filteredFAQs.map((faq, index) => (
                          <tr key={faq.id}>
                            <td>{(page - 1) * perPage + index + 1}</td>
                            <td>{truncateText(faq.question)}</td>
                            <td>{truncateText(faq.answer)}</td>
                            <td>
                              <div className="d-flex gap-1">
                                <button
                                  className="btn btn-info btn-sm"
                                  onClick={() => handleViewFAQ(faq.id)}
                                >
                                  <Eye size={16} />
                                </button>
                                <button
                                  className="btn btn-primary btn-sm"
                                  onClick={() => handleEditFAQ(faq.id)}
                                >
                                  <Edit size={16} />
                                </button>

                                <button 
                                    className="flex items-center gap-1 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600 transition"
                                    style={{ background: "red", border: "0px" }} 
                                    title="Delete"
                                    onClick={() => handleDeleteClick(faq.id)}
                                >
                                    <Trash size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="text-center py-4">No FAQs Found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                {!loading && filteredFAQs.length > 0 && (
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
        message="Are you sure you want to delete this FAQ?"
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

export default FAQs;