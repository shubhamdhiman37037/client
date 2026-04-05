import React, { useEffect, useState } from "react";
import Layout from "../includes/Layout";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getuserView } from "../../apis/userApis";
import { get_lease_list, get_user_View, get_categories } from "../../utils/thunkApis";
import { Eye, Trash } from "react-feather";
import { handleSortChange, calculatePaginationInfo } from "../../utils/common";
import {
  PaginationComponent,
  SortableColumnHeader,
} from "../../components/common/common";
import { dummyHome } from "../../common/asset-images";

const IMAGE_URL = import.meta.env.VITE_BASE_URL;

function Landloardview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.common.user);
  const queryParams = new URLSearchParams(location.search);
  const type = queryParams.get("type");
  const role = queryParams.get("role");
  const propertyId = queryParams.get("propertyId");
  const [searchTerm, setSearchTerm] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [furnishedStatus, setFurnishedStatus] = useState("");
  const [leaseTerm, setLeaseTerm] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [sortKey, setSortKey] = useState("id");
  const [sortOrder, setSortOrder] = useState("desc");
  const [loading, setLoading] = useState(true);
  const leases = useSelector(state => state.common.leases?.data || []);
  const categories = useSelector(state => state.common.categories?.data || []);

  const getUserView = async () => {
    try {
      await dispatch(
        get_user_View({
          id,
          page,
          perPage,
          sortKey,
          sortOrder,
        })
      );
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    dispatch(get_categories())
    dispatch(get_lease_list())
  }, [])
  useEffect(() => {
    getUserView();
  }, [id, page, perPage, sortKey, sortOrder]);

  const onSortChange = (key) => {
    const newSort = handleSortChange(key, sortKey, sortOrder);
    setSortKey(newSort.sortKey);
    setSortOrder(newSort.sortOrder);
    setPage(1);
  };

  useEffect(() => {
    if (user?.properties) {
      setFilteredProperties(user.properties);
    }
  }, [user?.properties]);
  const previouspage = async () => {
    if (type === "subscriber") {
      navigate(`/subscribers`);
    } else if (type === "propertyView") {
      navigate(`/properties/properties-view/${propertyId}?type=property`);
    }
    else {
      navigate("/landloard");
    }
  };

  useEffect(() => {
    const filtered = user?.properties?.filter((property) => {
      const matchSearch =
        searchTerm === "" ||
        property.property_name
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        property.property_type
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        property.furnished_status
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase());
      const matchType =
        propertyType === "" || property.property_type === parseInt(propertyType);
      const matchFurnished =
        furnishedStatus === "" || property.furnished_status === furnishedStatus;
      const matchLease = leaseTerm === "" || property.lease_terms === parseInt(leaseTerm);
      return matchSearch && matchType && matchFurnished && matchLease;
    });
    setFilteredProperties(filtered);
  }, [searchTerm, propertyType, furnishedStatus, leaseTerm, user?.properties]);



  const handleViewRating = () => {
    if (type === "subscriber") {
      if (role === "users") {
        navigate(`/subscriber/Ratings/${user?.id}?type1=subscriber&type=users`);
      } else {
        navigate(`/subscriber/Ratings/${user?.id}?type1=subscriber&type=landloard`);
      }
    }
    else {
      navigate(`/landloard/Ratings/${user?.id}?type=landloard`);
    }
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
                    <div
                      className="tab-pane active"
                      id="account"
                      aria-labelledby="account-tab"
                      role="tabpanel"
                    >
                      <div className="d-flex mb-2">
                        <img
                          src={user?.image ? `${IMAGE_URL}${user?.image}` : dummyHome}
                          alt="Product"
                          className="user-avatar users-avatar-shadow rounded me-2 my-25 cursor-pointer object-fit-cover"
                          height={140}
                          width={180}
                        />
                      </div>
                      <form className="form-validate">
                        <div className="row">
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="name">
                                Name
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Name"
                                name="name"
                                id="name"
                                value={user?.name || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="details">
                                Email
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Details"
                                value={user?.email || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="category">
                                Country Code
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Category"
                                name="category"
                                id="category"
                                value={user?.country_code || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="category">
                                Phone Number
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Category"
                                name="category"
                                id="category"
                                value={user?.phone_number || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-12 d-flex flex-sm-row flex-column mt-2">
                            <button
                              type="button"
                              className="btn btn-outline-secondary"
                              onClick={previouspage}
                            >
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
            <section className="app-user-list mb-5">
              <div className="card">
                <div className="card-header">
                  <h4 className="card-title">Properties List</h4>
                  <div className="row mt-1 w-100">
                    <div className="col-md-4 mb-2">
                      <div className="selected_aro position-relative">
                        <select
                          className="form-control"
                          value={propertyType}
                          onChange={(e) => setPropertyType(e.target.value)}
                        >
                          <option value="">Select Property Type</option>

                          {
                            categories?.map((catgeoryName, index) => {
                              return (
                                <option value={catgeoryName?.id}>{catgeoryName?.name}</option>
                              )
                            })
                          }

                        </select>
                      </div>
                    </div>
                    <div className="col-md-4 mb-2">
                      <div className="selected_aro position-relative">
                        <select
                          className="form-control"
                          value={furnishedStatus}
                          onChange={(e) => setFurnishedStatus(e.target.value)}
                        >
                          <option value="">Select Furnished Status</option>
                          <option value="Fully Furnished">Fully Furnished</option>
                          <option value="Not Furnished">Not Furnished</option>
                          <option value="Semi Furnished">Semi Furnished</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-4 mb-2">
                      <div className="selected_aro position-relative">
                        <select
                          className="form-control"
                          value={leaseTerm}
                          onChange={(e) => setLeaseTerm(e.target.value)}
                        >
                          <option value="">Select Lease Term</option>

                          {
                            leases?.map((leasesName, index) => {
                              return (
                                <option value={leasesName?.id}>{leasesName?.name}</option>
                              )
                            })
                          }

                        </select>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card-datatable table-responsive pt-0">
                  <table className="user-list-table table">
                    <thead className="table-light">
                      <tr>
                        <th />
                        <th>Sr No.</th>
                        <SortableColumnHeader
                          columnKey="property_name"
                          columnName="Property Name"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />

                        <SortableColumnHeader
                          columnKey="property_price"
                          columnName="Property Price"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />

                        <SortableColumnHeader
                          columnKey="property_size"
                          columnName="Property Size"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />

                        <SortableColumnHeader
                          columnKey="bathrooms"
                          columnName="Bathrooms"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />
                        <SortableColumnHeader
                          columnKey="bedrooms"
                          columnName="Bedrooms"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />
                        <SortableColumnHeader
                          columnKey="furnished_status"
                          columnName="Furnished"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />

                        <SortableColumnHeader
                          columnKey="lease_terms"
                          columnName="Lease Term"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />

                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody className="table-light">
                      {filteredProperties && filteredProperties.length > 0 ? (
                        filteredProperties.map((property, index) => (
                          <tr key={property.id}>
                            <th />
                            <td>{index + 1}</td>
                            <td>{property.property_name}</td>
                            <td>{'$' + property.property_price}</td>
                            <td>{property.property_size + ' sq ft'}</td>
                            <td>{property.bathrooms}</td>
                            <td>{property.bedrooms}</td>
                            <td>{property.furnished_status}</td>
                            <td>{property?.lease?.name || ""}</td>
                            <td>
                              <div>
                                <Link
                                  to={
                                    type === 'subscriber'
                                      ? `/subscriber/subscriber-view/${property?.id}?type=subscriber`
                                      : `/landloard/properties-view/${property?.id}?type=landloardview`
                                  }
                                  className="btn btn-sm theme-view"
                                  title="View"
                                >
                                  <Eye size={16} />
                                </Link>
                                {/* <button
                                  className="btn btn-sm btn-danger"
                                  title="Delete"
                                >
                                  <Trash size={16} />
                                </button> */}
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="14" className="text-center py-4">
                            No Properties Found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                {!loading && (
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
                )}
              </div>
            </section>
            <div style={{ height: "40px" }}></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Landloardview;
