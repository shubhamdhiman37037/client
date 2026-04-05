import React, { useEffect } from 'react'
import Layout from '../includes/Layout'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { getuserView } from '../../apis/userApis'
const IMAGE_URL = import.meta.env.VITE_BASE_URL

function Userview() {
    const { id } = useParams();
    const queryParams = new URLSearchParams(location.search);
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const state = useSelector((state) => state.user.singleUser)
    const propertyId = queryParams.get("propertyId");
    const type = queryParams.get("type");
    const getUserView = async () => {
        try {
            await dispatch(getuserView({ id }))
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        getUserView()
    }, [id])

    const previouspage = async () => {
        if (type === "subscriber") {
            navigate("/subscribers")
        } else if (type === "property") {
            navigate(`/properties/properties-view/${propertyId}?type=property`)
        }
        else {
            navigate("/users")
        }
    }

    const handlePropertyOnLeaseClick = () => {
        navigate(`/users/history/${state?.id}`)
    }

    const handleViewRating = () => {
        navigate(`/users/Ratings/${state?.id}?type=users`)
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
                                    {type === "users" && (
                                        <div className="d-flex justify-content-end mb-2">
                                            <button
                                                type="button"
                                                className="btn btn-primary"
                                                onClick={handlePropertyOnLeaseClick}
                                            >
                                                Property History
                                            </button>
                                        </div>
                                    )}
                                    <div className="d-flex justify-content-end mb-2">
                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                            onClick={handleViewRating}
                                        >
                                            View Rating
                                        </button>
                                    </div>
                                    <div className="tab-content">
                                        <div className="tab-pane active" id="account" aria-labelledby="account-tab" role="tabpanel">
                                            <div className="d-flex mb-2">
                                                <img src={`${IMAGE_URL}/${state?.image}`}
                                                    alt="Product"
                                                    className="user-avatar users-avatar-shadow rounded me-2 my-25 cursor-pointer object-fit-cover"
                                                    height={140} width={180} />
                                                {/* <div className="mt-50">
                                                    <div className="col-12 d-flex mt-1 px-0">
                                                        <label className="btn btn-primary me-75 mb-0" htmlFor="change-picture">
                                                            <span className="d-none d-sm-block">Change</span>
                                                            <input
                                                                className="form-control"
                                                                type="file"
                                                                id="change-picture"
                                                                hidden
                                                                accept="image/png, image/jpeg, image/jpg"
                                                            />
                                                            <span className="d-block d-sm-none">
                                                                <i className="me-0" data-feather="edit" />
                                                            </span>
                                                        </label>
                                                        <button className="btn btn-outline-secondary d-none d-sm-block">Remove</button>
                                                    </div>
                                                </div> */}
                                            </div>
                                            <form className="form-validate">
                                                <div className="row">
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="name">Name</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Name" name="name" id="name"
                                                                value={state?.name || ""} readOnly />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="details">Email</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Details" value={state?.email || ""} readOnly />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Country Code</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Category" name="category" id="category"
                                                                value={state?.country_code || ""} readOnly />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Phone Number</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Category" name="category"
                                                                id="category" value={state?.phone_number || ""} readOnly />
                                                        </div>
                                                    </div>
                                                    {/* <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="budget">Budget Range</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Budget" name="budget"
                                                                id="budget" value={`${state?.min_budget || 0} - ${state?.max_budget || 0}`} readOnly />
                                                        </div>
                                                    </div> */}
                                                    {/* <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="leaseTerm">Lease Term</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Lease Term" name="leaseTerm"
                                                                id="leaseTerm" value={state?.leaseName || ""} readOnly />
                                                        </div>
                                                    </div> */}
                                                    {/* <div className="col-md-12">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="preferences">Preferences</label>
                                                            <div className="d-flex flex-wrap gap-1">
                                                                {state?.userPreferences?.map((pref, index) => (
                                                                    <span key={index} className="badge bg-primary px-1 py-1 fs-5">{pref.preferencesName.name}</span>
                                                                ))}
                                                                {(!state?.userPreferences || state.userPreferences.length === 0) && 
                                                                    <span className="text-muted">No preferences selected</span>
                                                                }
                                                            </div>
                                                        </div>
                                                    </div> */}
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

export default Userview