import React, { useEffect, useState } from 'react'
import Layout from '../includes/Layout'
import { useDispatch, useSelector } from 'react-redux'
import { getallfavouriteproperties } from '../../apis/favouritepropertyApi'
import { Link } from 'react-router-dom'
import { Eye, Trash } from 'react-feather'
const IMAGE_URL = import.meta.env.VITE_BASE_IMAGE_URL

function Favouriteproperties() {
    const [searchTerm, setSearchTerm] = useState("");
    const dispatch = useDispatch();
    const state = useSelector((state) => state.favouriteproperty);
    const users = state?.data;
    
    const getAllUsers = async () => {
        try {
            await dispatch(getallfavouriteproperties());
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getAllUsers();
    }, []);

    const filteredUsers = users && users.length>0 && users?.filter((item) => {
        const search = searchTerm.toLowerCase();
        const { favourite_by, favourited_property } = item;
        return (
            favourite_by?.name?.toLowerCase().includes(search) ||
            favourite_by?.email?.toLowerCase().includes(search) ||
            favourited_property?.property_name?.toLowerCase().includes(search) ||
            favourited_property?.property_price?.toString().toLowerCase().includes(search) ||
            favourited_property?.bedrooms?.toString().toLowerCase().includes(search) ||
            favourited_property?.bathrooms?.toString().toLowerCase().includes(search) ||
            favourited_property?.dimensions?.toString().toLowerCase().includes(search) ||
            favourited_property?.furnished_status?.toLowerCase().includes(search)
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
                                    <h4 className="card-title">Favourite Properties List</h4>
                                    <div className="col-md-3" style={{ display: "flex" }}>
                                        <input type="text" className="form-control" placeholder="Search users .... "
                                            value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}/>
                                    </div>
                                </div>
                                <div className="card-datatable table-responsive pt-0">
                                    <table className="user-list-table table">
                                        <thead className="table-light">
                                            <tr>
                                                <th />
                                                <th>Sr No.</th>
                                                <th>User Name</th>
                                                <th>Image</th>
                                                <th>Property Name</th>
                                                <th>Property Price</th>
                                                <th>Bedrooms</th>
                                                <th>Bathrooms</th>
                                                <th>Dimensions</th>
                                                <th>Furnished Status</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="table-light">
                                            {filteredUsers && filteredUsers.length > 0 ? (
                                                filteredUsers.map((item, index) => (
                                                    <tr key={item.id}>
                                                        <th />
                                                        <td>{index + 1}</td>
                                                        <td>{item.favourite_by?.name || "N/A"}</td>
                                                        <td>
                                                            {item.favourite_by?.image ? (
                                                                <img src={`${IMAGE_URL}/${item.favourite_by.image}`}
                                                                    style={{ width: "80px", height: "60px" }}
                                                                    alt="Property"
                                                                />):("No Image")}
                                                        </td>
                                                        <td>{item.favourited_property?.property_name || "N/A"}</td>
                                                        <td>{item.favourited_property?.property_price || "N/A"}</td>
                                                        <td>{item.favourited_property?.bedrooms || "N/A"}</td>
                                                        <td>{item.favourited_property?.bathrooms || "N/A"}</td>
                                                        <td>{item.favourited_property?.dimensions || "N/A"}</td>
                                                        <td>{item.favourited_property?.furnished_status || "N/A"}</td>
                                                        <td>
                                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                                <Link to={`/favourite-properties/view/${item?.id}`}
                                                                    className="flex items-center gap-1 text-sm font-medium text-white bg-green-500 rounded hover:bg-green-600 transition theme-view"
                                                                    title="View">
                                                                    <Eye size={16} />
                                                                </Link>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="11" className="text-center py-4">
                                                        No Favourite Properties Found
                                                    </td>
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
        </>
    );
}

export default Favouriteproperties;
