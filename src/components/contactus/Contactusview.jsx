import React, { useEffect } from 'react'
import Layout from '../includes/Layout'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { getcontactusdetail } from '../../apis/contactusApis'
const IMAGE_URL = import.meta.env.VITE_BASE_IMAGE_URL

function Contactusview() {

    const { id } = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const state = useSelector((state) => state.contactus)
    const user = state?.data

    const getUserView = async () => {
        try {
            await dispatch(getcontactusdetail({ id }))
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        getUserView()
    }, [id])

    const previouspage = async () => {
        navigate("/contact-us")
    }
    return (
        <>
            <Layout />
            <div className="app-content content">
                <div className="content-overlay" />
                <div className="header-navbar-shadow" />
                <div className="content-wrapper container-xxl p-0">
                    <div className="content-header row"></div>
                    <div className="content-body">
                        <section className="app-user-edit">
                            <div className="card">
                                <div className="card-body">
                                    <div className="tab-content">
                                        <div className="tab-pane active" id="account" aria-labelledby="account-tab" role="tabpanel">
                                            <form className="form-validate">
                                                <div className="row">
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="name">Name</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Name" name="name" id="name"
                                                                value={user?.name || ""} readOnly />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="details">Email</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Details" value={user?.email || ""} readOnly />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Country Code</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Category" name="category" id="category"
                                                                value={user?.country_code || ""} readOnly />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Phone Number</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Category" name="category"
                                                                id="category" value={user?.phone || ""} readOnly />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-12">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Message</label>

                                                            <textarea
                                                                value={user?.message || ""}
                                                                className="form-control"
                                                                rows={5}
                                                                disabled
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="col-12 d-flex flex-sm-row flex-column mt-2">
                                                        <button type="button" className="btn btn-outline-secondary" onClick={previouspage}>
                                                            Back
                                                        </button>
                                                    </div>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Contactusview
