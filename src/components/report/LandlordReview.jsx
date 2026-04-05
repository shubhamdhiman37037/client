import React, { useEffect, useState } from 'react'
import Layout from '../includes/Layout'
import { Eye, Trash } from 'react-feather'
import { Link } from 'react-router-dom'
import { getallreportedusers } from '../../apis/reportuserApis'
import { useDispatch, useSelector } from 'react-redux'
import { toast, ToastContainer } from 'react-toastify'
import { handleSortChange, calculatePaginationInfo } from "../../utils/common"
import { PaginationComponent, SortableColumnHeader } from "../../components/common/common"
import DeleteConfirmationModal from "../../components/common/common-model/DeleteModel"
import getAxiosInstance from '../../utils/axios.config'

function LandlordReview() {
    const dispatch = useDispatch()
    const AxiosInstance = getAxiosInstance();
    const [searchTerm, setSearchTerm] = useState("")
    const response = useSelector(state => state.reportedusers)
    const reportedata = response?.data || []
    const pagination = response || {}

    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)
    const [perPage, setPerPage] = useState(10)
    const [sortKey, setSortKey] = useState("id")
    const [sortOrder, setSortOrder] = useState("desc")

    const [showModal, setShowModal] = useState(false)
    const [selectedReportId, setSelectedReportId] = useState(null)

    const getdata = async () => {
        try {
            setLoading(true)
            const resultAction = await dispatch(getallreportedusers({
                page,
                perPage,
                sortKey,
                sortOrder,
                role: 2,
            }))
            if (getallreportedusers.rejected.match(resultAction)) {
                if (page > 1) {
                    setPage(1)
                }
            }
            setLoading(false)
        } catch (error) {
            console.log(error)
            toast.error("Failed to fetch reported users")
            setLoading(false)
        }
    }

    useEffect(() => {
        getdata()
    }, [page, perPage, sortKey, sortOrder])

    const onSortChange = (key) => {
        const newSort = handleSortChange(key, sortKey, sortOrder)
        setSortKey(newSort.sortKey)
        setSortOrder(newSort.sortOrder)
        setPage(1)
    }

    const handlePageChange = (newPage) => {
        setPage(newPage)
    }

    const handlePerPageChange = (e) => {
        const newPerPage = parseInt(e.target.value)
        setPerPage(newPerPage)
        setPage(1)
    }

    const handleDeleteClick = (reportId) => {
        setSelectedReportId(reportId)
        setShowModal(true)
    }

    const handleConfirmDelete = async () => {
        try {
            await AxiosInstance.delete(`/deleteReport/${selectedReportId}`);
            toast.success("Review deleted successfully")
            setShowModal(false)
            if (reportedata.length === 1 && page > 1) {
                setPage(prev => prev - 1)
            } else {
                getdata()
            }
        } catch (error) {
            toast.error("Failed to delete review")
            setShowModal(false)
        }
    }

    const handleCancel = () => {
        setShowModal(false)
        setSelectedReportId(null)
    }

    const filteredUsers = searchTerm
        ? reportedata.filter((item) => {
            const search = searchTerm.toLowerCase()
            const reporterName = item?.reported_by?.name?.toLowerCase() || ""
            const reportedToName = item?.reported_to?.name?.toLowerCase() || ""
            const reason = item?.reason?.toLowerCase() || ""

            return (
                reporterName.includes(search) ||
                reportedToName.includes(search) ||
                reason.includes(search)
            )
        })
        : reportedata

    const totalCount = pagination.totalCount || 0
    const { totalPages, startItem, endItem } = calculatePaginationInfo(page, perPage, totalCount)

    return (
        <>
            <Layout />
            <div className="app-content content ">
                <div className="content-overlay" />
                <div className="header-navbar-shadow" />
                <div className="content-wrapper container-xxl p-0">
                    <div className="content-header row"></div>
                    <div className="content-body">
                        <section className="app-user-list">
                            <div className="card">
                                <div className="card-header">
                                    <h4 className="card-title">Landlord Review</h4>
                                    <div className="col-md-3" style={{ display: "flex" }}>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Search users .... "
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="card-datatable table-responsive pt-0">
                                    <table className="user-list-table table">
                                        <thead className="table-light">
                                            <tr>
                                                <th>Sr No.</th>
                                                <SortableColumnHeader
                                                    columnKey="reported_by.name"
                                                    columnName="Reviewed By"
                                                    currentSortKey={sortKey}
                                                    currentSortOrder={sortOrder}
                                                    onSortChange={onSortChange}
                                                />
                                                <SortableColumnHeader
                                                    columnKey="reported_to.name"
                                                    columnName="Reviewed To"
                                                    currentSortKey={sortKey}
                                                    currentSortOrder={sortOrder}
                                                    onSortChange={onSortChange}
                                                />
                                                <SortableColumnHeader
                                                    columnKey="reason"
                                                    columnName="Review"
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
                                                    <td colSpan="5" className="text-center py-4">
                                                        <div className="spinner-border text-primary" role="status">
                                                            <span className="visually-hidden">Loading...</span>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ) : filteredUsers.length > 0 ? (
                                                filteredUsers.map((item, index) => (
                                                    <tr key={item.id}>
                                                        <td>{(page - 1) * perPage + index + 1}</td>
                                                        <td>{item?.reported_by?.name || "N/A"}</td>
                                                        <td>{item?.reported_to?.name || "N/A"}</td>
                                                        <td>{item.reason}</td>
                                                        <td>
                                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                                <Link to={`/reported-landlords/view/${item?.id}`}
                                                                    className="flex items-center gap-1 text-sm font-medium text-white bg-green-500 rounded hover:bg-green-600 transition theme-view"
                                                                    title="View">
                                                                    <Eye size={16} />
                                                                </Link>
                                                                <button
                                                                    className="flex items-center gap-1 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600 transition"
                                                                    style={{ background: "red", border: "0px" }}
                                                                    title="Delete"
                                                                    onClick={() => handleDeleteClick(item.id)}
                                                                >
                                                                    <Trash size={16} />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="5" className="text-center py-4">No reviews found.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                {/* {!loading && filteredUsers.length > 0 && (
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
                                )} */}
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
                message="Are you sure you want to delete this review?"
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
    )
}

export default LandlordReview