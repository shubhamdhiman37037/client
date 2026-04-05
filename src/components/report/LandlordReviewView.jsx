import React, { useEffect } from 'react'
import Layout from '../includes/Layout'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { getreportedusers } from '../../apis/reportuserApis'
const IMAGE_URL = import.meta.env.VITE_BASE_IMAGE_URL

function LandlordReviewView() {

    const { id } = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const data = useSelector(state => state.reportedusers.data)
    const userdata = data?.body

    const getUserView = async () => {
        try {
            await dispatch(getreportedusers({ id }))
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        getUserView()
    }, [id])

    const previouspage = async () => {
        navigate("/reported-users")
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
                                                <h2 style={{ padding: "10px" }}>Review Details</h2>
                                                <div className="row">
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="name">Reviewed By</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Name" name="name" id="name"
                                                                value={userdata?.reportedBy?.name || ""} readOnly />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="reportedToEmail">Reviewed By (Email)</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Details" value={userdata?.reportedBy?.email || ""} readOnly />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="details">Reviewed To</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Details" value={userdata?.reportedUser?.name || ""} readOnly />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="details">Reviewed To (Email)</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Details" value={userdata?.reportedUser?.email || ""} readOnly />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-12">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Review</label>

                                                            <textarea
                                                                value={userdata?.reason || ""}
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

export default LandlordReviewView
