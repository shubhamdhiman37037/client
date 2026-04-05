import React, { useEffect, useRef, useState } from 'react'
import Layout from '../includes/Layout'
import { useDispatch, useSelector } from 'react-redux'
import { deletUser } from '../../apis/userApis'
import { getcontactus } from '../../apis/contactusApis';
import { Link } from 'react-router-dom';
import getAxiosInstance from "../../utils/axios.config";
import { Eye, Trash } from 'react-feather';
import { toast, ToastContainer } from "react-toastify";
const IMAGE_URL = import.meta.env.VITE_BASE_IMAGE_URL

function Contactus() {
    const dispatch = useDispatch()
    const state = useSelector((state) => state.contactus)
    const users = state.data
    const [searchTerm, setSearchTerm] = useState()
    const [showModal, setShowModal] = useState(false)
    const [selectedId, setSelectedId] = useState(null)

    const getAllUsers = async () => {
        try {
            await dispatch(getcontactus())
        } catch (error) {
            console.log(error);
        }
    }

    const handleDeleteClick = (id) => {
        setSelectedId(id)
        setShowModal(true)
    }

    const handleConfirmDelete = async () => {
        try {
            await getAxiosInstance().delete(`/deleteContactUs/${selectedId}`);
            toast.success("Message deleted successfully");
            setShowModal(false)
            getAllUsers()
        } catch (error) {
            setShowModal(false);
            toast.error(error?.response?.data?.message, "Something went wrong");
        }
    }

    const handleCancel = () => {
        setShowModal(false)
        setSelectedId(null)
    }

    useEffect(() => {
        getAllUsers()
    }, [])

    const filteredUsers = users && users.length > 0 && users.filter((item) => {
        const search = searchTerm?.toLowerCase() || '';
        return (
            item?.name?.toLowerCase().includes(search) ||
            item?.email?.toLowerCase().includes(search) ||
            item?.country_code?.toString().toLowerCase().includes(search) ||
            item?.phone?.toString().toLowerCase().includes(search)
        );
    });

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
                                    <h4 className="card-title">Contact Us List</h4>
                                    <div className="col-md-3" style={{ display: "flex" }}>
                                        <input type="text" className="form-control" placeholder="Search users .... "
                                            value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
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
                                                <th>Country Code</th>
                                                <th>Phone</th>
                                                {/* <th>Message</th> */}
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="table-light">
                                            {filteredUsers && filteredUsers.length > 0 && filteredUsers.map((user, index) => (
                                                <tr key={user.id}>
                                                    <th />
                                                    <td>{index + 1}</td>
                                                    <td>{user.name}</td>
                                                    <td>{user.email}</td>
                                                    <td>+{user.country_code}</td>
                                                    <td>{user.phone}</td>
                                                    {/* <td>{user.message}</td> */}
                                                    <td className="flex gap-2 p-2">
                                                        <Link to={`/contact-us/view/${user.id}`}
                                                            className="flex items-center gap-1 text-sm font-medium text-white bg-green-500 rounded hover:bg-green-600 transition theme-view m-2"
                                                            title="View">
                                                            <Eye size={16} />
                                                        </Link>
                                                        <button
                                                            className="flex items-center gap-1 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600 transition"
                                                            style={{ background: "red", border: "0px" }}
                                                            title="Delete" onClick={() => handleDeleteClick(user.id)}>
                                                            <Trash size={16} />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
            {/* {delete-modal} */}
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
            <ToastContainer
                position="top-right"
                autoClose={1000}
                hideProgressBar
                closeOnClick
                rtl={false}
            />
            {/* {delete-modal} */}
        </>
    )
}

export default Contactus
