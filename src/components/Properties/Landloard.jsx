import React, { useEffect, useState } from 'react'
import Layout from '../includes/Layout'
import { useDispatch, useSelector } from 'react-redux'
import { changeuserStatus, deletUser, getusers } from '../../apis/userApis'
import { Edit, Trash, Eye } from "react-feather";
import { Link } from 'react-router-dom';
import { get_approved_status } from '../../utils/thunkApis';
import { toast, ToastContainer } from 'react-toastify';

const IMAGE_URL = import.meta.env.VITE_BASE_URL

function Landloard() {
    const dispatch = useDispatch()
    const state = useSelector((state) => state.user)
    let role = 1
    const users = state.data
    const loggedInuser = localStorage.getItem("user")
    const loggedInuserId = JSON.parse(loggedInuser)?.id

    const [showModal, setShowModal] = useState(false)
    const [showApprovalModal, setShowApprovalModal] = useState(false)
    const [selectedUserId, setSelectedUserId] = useState(null)
    const [searchQuery, setSearchQuery] = useState("")

    const getAllUsers = async () => {
        try {
            await dispatch(getusers(role))
        } catch (error) {
            console.log(error);
        }
    }

    const handleDeleteClick = (userId) => {
        setSelectedUserId(userId)
        setShowModal(true)
    }

    const handleConfirmDelete = async () => {
        await dispatch(deletUser({ id: selectedUserId }))
        setShowModal(false)
        getAllUsers()
    }

    const handleCancel = () => {
        setShowModal(false)
        setSelectedUserId(null)
    }

    useEffect(() => {
        getAllUsers()
    }, [])

    const userInactive = async (id) => {
        try {
            const user = users.find((u) => u.id === id)
            const newStatus = user.status === 1 ? 0 : 1
            await dispatch(changeuserStatus({ id, status: { status: newStatus } }))
            getAllUsers()
        } catch (error) {
            console.log(error)
        }
    }

    const handleApproveClick = (userId) => {
        setSelectedUserId(userId)
        setShowApprovalModal(true)
    }

    const handleConfirmApproval = async () => {
        try {
            const user = users.find((u) => u.id === selectedUserId)
            const newStatus = user.isApproved === 1 ? 0 : 1
            const objTosend = { id: selectedUserId, isApproved: newStatus }
            await dispatch(get_approved_status(objTosend))
            setShowApprovalModal(false)
            setSelectedUserId(null)
            getAllUsers()
            toast.success("Approved successfully")
        } catch (error) {
            console.log(error)
        }
    }

    const handleCancelApproval = () => {
        setShowApprovalModal(false)
        setSelectedUserId(null)
    }

    const filteredUsers = users && users?.filter(user => user.id !== loggedInuserId)
        ?.filter((user) => {
            const query = searchQuery.toLowerCase()
            const statusText = user.status === 1 ? "active" : "inactive"
            return (
                user.name.toLowerCase().includes(query) ||
                user.email.toLowerCase().includes(query) ||
                statusText.includes(query)
            )
        })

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
                                    <h4 className="card-title">Landlord's List</h4>
                                    <div className="col-md-3" style={{ display: "flex" }}>
                                        <input type="text" className="form-control"
                                            placeholder="Search users .... " value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)} />
                                    </div>
                                </div>
                                <div className="card-datatable table-responsive pt-0">
                                    <table className="user-list-table table">
                                        <thead className="table-light">
                                            <tr>
                                                <th />
                                                <th>Sr No.</th>
                                                <th>Name</th>
                                                <th>Email</th>
                                                <th>Image</th>
                                                <th>Country Code</th>
                                                <th>Phone</th>
                                                <th>Status</th>
                                                <th>Approval Status</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="table-light">
                                            {filteredUsers && filteredUsers.length > 0 ? (
                                                filteredUsers.map((user, index) => (
                                                    <tr key={user.id}>
                                                        <th />
                                                        <td>{index + 1}</td>
                                                        <td>{user.name || ""}</td>
                                                        <td>{user.email || ""}</td>
                                                        <td>{user.image ? (
                                                            <img src={`${IMAGE_URL}/${user.image}`}
                                                                style={{ width: "80px", height: "60px", objectFit: "cover" }}
                                                                alt="User" />
                                                        ) : "No Image"}
                                                        </td>
                                                        <td>+{user.country_code || ""}</td>
                                                        <td>{user.phone_number || ""}</td>
                                                        <td>
                                                            <button
                                                                className="btn btn-sm fw-bold text-white"
                                                                onClick={() => userInactive(user.id)}
                                                                title={user.status === 1 ? "Active" : "Inactive"}
                                                                style={{
                                                                    padding: "10px 14px",
                                                                    backgroundColor: user.status === 1 ? "#01b201" : "#ff0000",
                                                                    border: "none"
                                                                }}>
                                                                {user.status === 1 ? "Active" : "Inactive"}
                                                            </button>
                                                        </td>
                                                        <td>
                                                            <button
                                                                className="btn btn-sm fw-bold text-white"
                                                                onClick={() => user.isApproved !== 1 && handleApproveClick(user.id)}
                                                                title={user.isApproved === 1 ? "Approved" : "Pending"}
                                                                disabled={user?.isApproved === 1}
                                                                style={{
                                                                    padding: "10px 14px",
                                                                    backgroundColor: user.isApproved === 1 ? "#2890b7" : "#ff0000",
                                                                    border: "none"
                                                                }}>
                                                                {user.isApproved === 1 ? "Approved" : "Pending"}
                                                            </button>
                                                        </td>
                                                        <td className="flex gap-2 p-2">
                                                            <Link to={`/landloard/landloard-view/${user.id}`}
                                                                className="flex items-center gap-1 text-sm font-medium text-white bg-green-500 rounded hover:bg-green-600 m-1 transition theme-view"
                                                                title="View">
                                                                <Eye size={16} />
                                                            </Link>
                                                            {/* <button className="flex items-center gap-1 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600 transition"
                                                                style={{ background: "red", border: "0px" }} title="Delete"
                                                                onClick={() => handleDeleteClick(user.id)}>
                                                                <Trash size={16} />
                                                            </button> */}
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="9" className="text-center py-4">No Users Found</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>

            {/* Delete Modal */}
            {showModal && (
                <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Confirm Delete</h5>
                                <button type="button" className="close" onClick={handleCancel} style={{ border: "0px" }}>
                                    <span style={{ fontSize: "20px" }}>&times;</span>
                                </button>
                            </div>
                            <div className="modal-body">
                                <p style={{ fontSize: "15px", fontWeight: "500" }}>Are you sure you want to delete this user?</p>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-success" onClick={handleCancel}>Cancel</button>
                                <button type="button" className="btn btn-danger" onClick={handleConfirmDelete}>Delete</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {showApprovalModal && (
                <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Confirm Approval</h5>
                                <button type="button" className="close" onClick={handleCancelApproval} style={{ border: "0px" }}>
                                    <span style={{ fontSize: "20px" }}>&times;</span>
                                </button>
                            </div>
                            <div className="modal-body">
                                <p style={{ fontSize: "15px", fontWeight: "500" }}>Are you sure you want to approve this landlord?</p>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={handleCancelApproval}>No</button>
                                <button type="button" className="btn btn-primary" onClick={handleConfirmApproval}>Yes</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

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
export default Landloard