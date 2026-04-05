import React, { useEffect } from 'react'
import Layout from '../includes/Layout'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { getfavouritepropertyview } from '../../apis/favouritepropertyApi'
const IMAGE_URL = import.meta.env.VITE_BASE_IMAGE_URL

function Favouritepropertyview() {
    const {id} = useParams()
    const navigate = useNavigate()
    const dispatch  = useDispatch()
    const state = useSelector((state)=>state.favouriteproperty.data)
    
    const getUserView = async()=>{
        try {
            await dispatch(getfavouritepropertyview({id}))            
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(()=>{
        getUserView()
    },[id])

    const previouspage = async()=>{
        navigate("/favourite-properties")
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
                                            <div className="d-flex mb-2">
                                                <img src={`${IMAGE_URL}/${state?.favourite_by?.image}`}
                                                    alt="Product"
                                                    className="user-avatar users-avatar-shadow rounded me-2 my-25 cursor-pointer"
                                                    height={140} width={180}/>
                                            </div>
                                            <form className="form-validate">
                                                <div className="row">
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="name">User Name</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Name" name="name" id="name"
                                                                value={state?.favourite_by?.name || ""} readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="details">User Email</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Details" value={state?.favourite_by?.email || ""} readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Property name</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Category" name="category" id="category"
                                                                value={state?.favourited_property?.property_name || ""} readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Property Price</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Category" name="category"
                                                                id="category" value={state?.favourited_property?.property_price || ""} readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Property Size</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Category" name="category"
                                                                id="category" value={state?.favourited_property?.property_size || ""} readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Property Type</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Category" name="category"
                                                                id="category" value={state?.favourited_property?.property_type || ""} readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Bathrooms</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Category" name="category"
                                                                id="category" value={state?.favourited_property?.bathrooms || ""} readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Bedrooms</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Category" name="category"
                                                                id="category" value={state?.favourited_property?.bedrooms || ""} readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Dimensions</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Category" name="category"
                                                                id="category" value={state?.favourited_property?.dimensions || ""} readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Features Amenities</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Category" name="category"
                                                                id="category" value={state?.favourited_property?.features_amenities || ""} readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Furnished Status</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Category" name="category"
                                                                id="category" value={state?.favourited_property?.furnished_status || ""} readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-1">
                                                            <label className="form-label" htmlFor="category">Lease Terms</label>
                                                            <input type="text" className="form-control"
                                                                placeholder="Category" name="category"
                                                                id="category" value={state?.favourited_property?.lease_terms || ""} readOnly/>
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

export default Favouritepropertyview
