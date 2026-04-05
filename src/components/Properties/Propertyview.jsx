import React, { useEffect, useState } from "react";
import Layout from "../includes/Layout";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { get_property_by_id, get_user_history, get_all_user_history } from "../../utils/thunkApis";
import { handleSortChange, calculatePaginationInfo } from "../../utils/common";
import {
  PaginationComponent,
  SortableColumnHeader,
} from "../../components/common/common";
import { Eye, Trash } from "react-feather";

const IMAGE_URL = import.meta.env.VITE_BASE_URL;

function Propertyview() {
  const { id } = useParams();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const type = queryParams.get("type");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const propertyView = useSelector((state) => state.common.propertyView || {});
  const propertyImages = propertyView?.property_images;
  const history = useSelector((state) => state.common.history || []);
  const [sortKey, setSortKey] = useState("id");
  const [sortOrder, setSortOrder] = useState("desc");
  const userId = propertyView?.user_id;
  const [loading, setLoading] = useState(true);

  const userHistory = useSelector((state) => state.common.userHistory || []);
  const getUserView = async () => {
    try {
      await dispatch(get_property_by_id({ id }));
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getUserView();
  }, [id]);
  useEffect(() => {
    if (id) {
      const historydata = {
        id, page: 1, perPage: 10, sortKey, sortOrder
      }
      dispatch(get_all_user_history(historydata));
    }
  }, [id, dispatch, sortKey, sortOrder]);
  useEffect(() => {
    get_user_history();
  }, []);

  const previouspage = () => {
    if (type === "landloardview") {
      navigate(`/landloard/landloard-view/${propertyView.user_id}`);
    } else if (type === "subscriber") {
      navigate(`/subscriber/subscribers-view/${propertyView.user_id}?type=subscriber`);
    }
    else if (type === "history") {
      navigate(`/users/history/${history?.id}`);
    } else {
      navigate("/properties");
    }
  };
  // const previouspage = async () => {
  //   navigate("/properties");
  // };
  const onSortChange = (key) => {
    const newSort = handleSortChange(key, sortKey, sortOrder);
    setSortKey(newSort.sortKey);
    setSortOrder(newSort.sortOrder);
    setPage(1);
  };

  const featureNames = propertyView?.property_feature?.map(
    (feat) => feat?.feature?.name
  )?.filter(Boolean).join(', ');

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
                    <div
                      className="tab-pane active"
                      id="account"
                      aria-labelledby="account-tab"
                      role="tabpanel"
                    >
                      <div className="d-flex mb-2">
                        <div className="row g-2 mb-3 w-100">
                          {propertyImages?.map((media, index) => (
                            <div className="col-md-4 col-sm-6" key={index}>
                              {media.media_type === 0 ? (
                                <img
                                  src={`${IMAGE_URL}${media?.image}`}
                                  alt={`Property Media ${index + 1}`}
                                  className="img-fluid rounded shadow-sm w-100"
                                  style={{
                                    height: "220px",
                                    objectFit: "cover",
                                  }}
                                />
                              ) : (
                                <video
                                  controls
                                  className="img-fluid rounded shadow-sm w-100"
                                  style={{
                                    height: "220px",
                                    objectFit: "cover",
                                  }}
                                >
                                  <source
                                    src={`${IMAGE_URL}${media.image}`}
                                    type="video/mp4"
                                  />
                                  Your browser does not support the video tag.
                                </video>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                      <form className="form-validate">
                        <div className="row">
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="name">
                                Property Name
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Name"
                                name="name"
                                id="name"
                                value={propertyView?.property_name || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="name">
                                Property Price
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Name"
                                name="name"
                                id="name"
                                value={'$' + propertyView?.property_price || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="name">
                                Property Size
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Name"
                                name="name"
                                id="name"
                                value={propertyView?.property_size + ' sq ft' || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="name">
                                Dimensions
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Name"
                                name="name"
                                id="name"
                                value={propertyView?.dimensions || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="name">
                                Bathrooms
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Name"
                                name="name"
                                id="name"
                                value={propertyView?.bathrooms || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="name">
                                Bedrooms
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Name"
                                name="name"
                                id="name"
                                value={propertyView?.bedrooms || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="details">
                                Features and Amenities
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Details"
                                value={featureNames || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="category">
                                Furnished Status
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Category"
                                name="category"
                                id="category"
                                value={propertyView?.furnished_status || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="category">
                                Lease Terms
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Category"
                                name="category"
                                id="category"
                                value={propertyView?.lease?.name || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="category">
                                Property Type
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Category"
                                name="category"
                                id="category"
                                value={propertyView?.category?.name || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="category">
                                Description
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Category"
                                name="category"
                                id="category"
                                value={propertyView?.description || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="category">
                                Address
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Address"
                                name="Address"
                                id="category"
                                value={propertyView?.address || ""}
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
                          <div className="col-12 d-flex flex-sm-row flex-column mt-2">

                            {type === "property" && (
                              <button
                                type="button"
                                className="btn btn-success"
                                onClick={() =>
                                  navigate(
                                    `/properties/landloard-view/${propertyView.user_id}?type=propertyView&propertyId=${propertyView.id}`
                                  )
                                }
                              >
                                Landlord View
                              </button>
                            )}
                          </div>
                          <div className="col-2 d-flex  flex-column mt-1">
                            {type === "property" && (
                              <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() =>
                                  navigate(
                                    `/properties/properties-view/Ratings/${propertyView.id}?type=propertyRating`
                                  )
                                }
                              >
                                View Rating
                              </button>
                            )}
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {type === "property" && (
              <section className="app-user-list mb-5">
                <div className="card">
                  <h4 className="card-title m-2">Property History</h4>

                  <div className="card-datatable table-responsive pt-0">
                    <table className="user-list-table table">
                      <thead className="table-light">
                        <tr>
                          <th />
                          <th>Sr No.</th>
                          <SortableColumnHeader
                            columnKey="name"
                            columnName="Tenant Name"
                            currentSortKey={sortKey}
                            currentSortOrder={sortOrder}
                            onSortChange={onSortChange}
                          />
                          <SortableColumnHeader
                            columnKey="email"
                            columnName="Email"
                            currentSortKey={sortKey}
                            currentSortOrder={sortOrder}
                            onSortChange={onSortChange}
                          />
                          <SortableColumnHeader
                            columnKey="phone"
                            columnName="Phone Number"
                            currentSortKey={sortKey}
                            currentSortOrder={sortOrder}
                            onSortChange={onSortChange}
                          />
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody className="table-light">
                        {userHistory && userHistory.length > 0 && userHistory.some(item => item.tenant) ? (
                          userHistory.map((userProperty, index) =>
                            userProperty.tenant ? (
                              <tr key={userProperty.tenant?.id}>
                                <th />
                                <td>{index + 1}</td>
                                <td>{userProperty.tenant?.name}</td>
                                <td>{userProperty.tenant?.email}</td>
                                <td> +{userProperty.tenant?.country_code} {userProperty.tenant?.phone_number}</td>
                                <td>
                                  <div className="d-flex gap-1 justify-content-center">
                                    <Link to={`/properties/historyuser/${userProperty.tenant.id}?propertyId=${propertyView.id}&type=property`}
                                      className="btn btn-sm btn-success"
                                      title="View"
                                    >
                                      <Eye size={16} />
                                    </Link>

                                  </div>
                                </td>
                              </tr>
                            ) : null
                          )
                        ) : (
                          <tr>
                            <td colSpan="14" className="text-center py-4">
                              No User History Found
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
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Propertyview;











// import React, { useEffect, useState } from "react";
// import Layout from "../includes/Layout";
// import { useDispatch, useSelector } from "react-redux";
// import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
// import { get_property_by_id, get_user_history, get_all_user_history } from "../../utils/thunkApis";
// import { handleSortChange, calculatePaginationInfo } from "../../utils/common";
// import {
//   PaginationComponent,
//   SortableColumnHeader,
// } from "../../components/common/common";
// import { Eye, Trash } from "react-feather";

// const IMAGE_URL = import.meta.env.VITE_BASE_URL;

// function Propertyview() {
//   const { id } = useParams();
//   const location = useLocation();
//   const queryParams = new URLSearchParams(location.search);
//   const type = queryParams.get("type");
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const propertyView = useSelector((state) => state.common.propertyView || {});
//   const propertyImages = propertyView?.property_images;
//   const history = useSelector((state) => state.common.history || []);
//   const [sortKey, setSortKey] = useState("id");
//   const [sortOrder, setSortOrder] = useState("desc");
//   const userId = propertyView?.user_id;
//   const [loading, setLoading] = useState(true);

//   const userHistory = useSelector((state) => state.common.userHistory || []);
//   const getUserView = async () => {
//     try {
//       await dispatch(get_property_by_id({ id }));
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   useEffect(() => {
//     getUserView();
//   }, [id]);
//   useEffect(() => {
//     if (id) {
//       const historydata = {
//         id, page: 1, perPage: 10, sortKey, sortOrder
//       }
//       dispatch(get_all_user_history(historydata));
//     }
//   }, [id, dispatch, sortKey, sortOrder]);
//   useEffect(() => {
//     get_user_history();
//   }, []);

//   const previouspage = () => {
//     if (type === "landloardview") {
//       navigate(`/landloard/landloard-view/${propertyView.user_id}`);
//     } else if (type === "subscriber") {
//       navigate(`/subscriber/subscribers-view/${propertyView.user_id}?type=subscriber`);
//     }
//     else if (type === "history") {
//       navigate(`/users/history/${history?.id}`);
//     } else {
//       navigate("/properties");
//     }
//   };
//   // const previouspage = async () => {
//   //   navigate("/properties");
//   // };
//   const onSortChange = (key) => {
//     const newSort = handleSortChange(key, sortKey, sortOrder);
//     setSortKey(newSort.sortKey);
//     setSortOrder(newSort.sortOrder);
//     setPage(1);
//   };

//   const featureNames = propertyView?.property_feature?.map(
//     (feat) => feat?.feature?.name
//   )?.filter(Boolean).join(', ');

//   return (
//     <>
//       <Layout />
//       <div className="app-content content">
//         <div className="content-overlay" />
//         <div className="header-navbar-shadow" />
//         <div className="content-wrapper container-xxl p-0">
//           <div className="content-header row"></div>
//           <div className="content-body">
//             <section className="app-user-edit">
//               <div className="card">
//                 <div className="card-body">
//                   <div className="tab-content">
//                     <div
//                       className="tab-pane active"
//                       id="account"
//                       aria-labelledby="account-tab"
//                       role="tabpanel"
//                     >
//                       <div className="d-flex mb-2">
//                         <div className="row g-2 mb-3 w-100">
//                           {propertyImages?.map((media, index) => (
//                             <div className="col-md-4 col-sm-6" key={index}>
//                               {media.media_type === 0 ? (
//                                 <img
//                                   src={`${IMAGE_URL}${media?.image}`}
//                                   alt={`Property Media ${index + 1}`}
//                                   className="img-fluid rounded shadow-sm w-100"
//                                   style={{
//                                     height: "220px",
//                                     objectFit: "cover",
//                                   }}
//                                 />
//                               ) : (
//                                 <video
//                                   controls
//                                   className="img-fluid rounded shadow-sm w-100"
//                                   style={{
//                                     height: "220px",
//                                     objectFit: "cover",
//                                   }}
//                                 >
//                                   <source
//                                     src={`${IMAGE_URL}${media.image}`}
//                                     type="video/mp4"
//                                   />
//                                   Your browser does not support the video tag.
//                                 </video>
//                               )}
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                       <form className="form-validate">
//                         <div className="row">
//                           <div className="col-md-6">
//                             <div className="mb-1">
//                               <label className="form-label" htmlFor="name">
//                                 Property Name
//                               </label>
//                               <input
//                                 type="text"
//                                 className="form-control"
//                                 placeholder="Name"
//                                 name="name"
//                                 id="name"
//                                 value={propertyView?.property_name || ""}
//                                 readOnly
//                               />
//                             </div>
//                           </div>
//                           <div className="col-md-6">
//                             <div className="mb-1">
//                               <label className="form-label" htmlFor="name">
//                                 Property Price
//                               </label>
//                               <input
//                                 type="text"
//                                 className="form-control"
//                                 placeholder="Name"
//                                 name="name"
//                                 id="name"
//                                 value={'$' + propertyView?.property_price || ""}
//                                 readOnly
//                               />
//                             </div>
//                           </div>
//                           <div className="col-md-6">
//                             <div className="mb-1">
//                               <label className="form-label" htmlFor="name">
//                                 Property Size
//                               </label>
//                               <input
//                                 type="text"
//                                 className="form-control"
//                                 placeholder="Name"
//                                 name="name"
//                                 id="name"
//                                 value={propertyView?.property_size + ' sq ft' || ""}
//                                 readOnly
//                               />
//                             </div>
//                           </div>
//                           <div className="col-md-6">
//                             <div className="mb-1">
//                               <label className="form-label" htmlFor="name">
//                                 Dimensions
//                               </label>
//                               <input
//                                 type="text"
//                                 className="form-control"
//                                 placeholder="Name"
//                                 name="name"
//                                 id="name"
//                                 value={propertyView?.dimensions || ""}
//                                 readOnly
//                               />
//                             </div>
//                           </div>
//                           <div className="col-md-6">
//                             <div className="mb-1">
//                               <label className="form-label" htmlFor="name">
//                                 Bathrooms
//                               </label>
//                               <input
//                                 type="text"
//                                 className="form-control"
//                                 placeholder="Name"
//                                 name="name"
//                                 id="name"
//                                 value={propertyView?.bathrooms || ""}
//                                 readOnly
//                               />
//                             </div>
//                           </div>
//                           <div className="col-md-6">
//                             <div className="mb-1">
//                               <label className="form-label" htmlFor="name">
//                                 Bedrooms
//                               </label>
//                               <input
//                                 type="text"
//                                 className="form-control"
//                                 placeholder="Name"
//                                 name="name"
//                                 id="name"
//                                 value={propertyView?.bedrooms || ""}
//                                 readOnly
//                               />
//                             </div>
//                           </div>
//                           <div className="col-md-6">
//                             <div className="mb-1">
//                               <label className="form-label" htmlFor="details">
//                                 Features and Amenities
//                               </label>
//                               <input
//                                 type="text"
//                                 className="form-control"
//                                 placeholder="Details"
//                                 value={featureNames || ""}
//                                 readOnly
//                               />
//                             </div>
//                           </div>
//                           <div className="col-md-6">
//                             <div className="mb-1">
//                               <label className="form-label" htmlFor="category">
//                                 Furnished Status
//                               </label>
//                               <input
//                                 type="text"
//                                 className="form-control"
//                                 placeholder="Category"
//                                 name="category"
//                                 id="category"
//                                 value={propertyView?.furnished_status || ""}
//                                 readOnly
//                               />
//                             </div>
//                           </div>
//                           <div className="col-md-6">
//                             <div className="mb-1">
//                               <label className="form-label" htmlFor="category">
//                                 Lease Terms
//                               </label>
//                               <input
//                                 type="text"
//                                 className="form-control"
//                                 placeholder="Category"
//                                 name="category"
//                                 id="category"
//                                 value={propertyView?.lease?.name || ""}
//                                 readOnly
//                               />
//                             </div>
//                           </div>
//                           <div className="col-md-6">
//                             <div className="mb-1">
//                               <label className="form-label" htmlFor="category">
//                                 Property Type
//                               </label>
//                               <input
//                                 type="text"
//                                 className="form-control"
//                                 placeholder="Category"
//                                 name="category"
//                                 id="category"
//                                 value={propertyView?.category?.name || ""}
//                                 readOnly
//                               />
//                             </div>
//                           </div>
//                           <div className="col-md-6">
//                             <div className="mb-1">
//                               <label className="form-label" htmlFor="category">
//                                 Description
//                               </label>
//                               <input
//                                 type="text"
//                                 className="form-control"
//                                 placeholder="Category"
//                                 name="category"
//                                 id="category"
//                                 value={propertyView?.description || ""}
//                                 readOnly
//                               />
//                             </div>
//                           </div>
//                           <div className="col-md-6">
//                             <div className="mb-1">
//                               <label className="form-label" htmlFor="category">
//                                 Address
//                               </label>
//                               <input
//                                 type="text"
//                                 className="form-control"
//                                 placeholder="Address"
//                                 name="Address"
//                                 id="category"
//                                 value={propertyView?.address || ""}
//                                 readOnly
//                               />
//                             </div>
//                           </div>
//                           <div className="col-12 d-flex flex-sm-row flex-column mt-2">
//                             <button
//                               type="button"
//                               className="btn btn-outline-secondary"
//                               onClick={previouspage}
//                             >
//                               Back
//                             </button>
//                           </div>
//                           <div className="col-12 d-flex flex-sm-row flex-column mt-2">

//                             {type === "property" && (
//                               <button
//                                 type="button"
//                                 className="btn btn-success"
//                                 onClick={() =>
//                                   navigate(
//                                     `/properties/landloard-view/${propertyView.user_id}?type=propertyView&propertyId=${propertyView.id}`
//                                   )
//                                 }
//                               >
//                                 Landlord View
//                               </button>
//                             )}
//                           </div>
//                           <div className="col-2 d-flex  flex-column mt-1">
//                             {type === "property" && (
//                               <button
//                                 type="button"
//                                 className="btn btn-primary"
//                                 onClick={() =>
//                                   navigate(
//                                     `/properties/properties-view/Ratings/${propertyView.id}?type=propertyRating`
//                                   )
//                                 }
//                               >
//                                 View Rating
//                               </button>
//                             )}
//                           </div>
//                         </div>
//                       </form>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </section>
//             {type === "property" && (
//               <section className="app-user-list mb-5">
//                 <div className="card">
//                   <h4 className="card-title m-2">Property History</h4>

//                   <div className="card-datatable table-responsive pt-0">
//                     <table className="user-list-table table">
//                       <thead className="table-light">
//                         <tr>
//                           <th />
//                           <th>Sr No.</th>
//                           <SortableColumnHeader
//                             columnKey="name"
//                             columnName="Tenant Name"
//                             currentSortKey={sortKey}
//                             currentSortOrder={sortOrder}
//                             onSortChange={onSortChange}
//                           />
//                           <SortableColumnHeader
//                             columnKey="email"
//                             columnName="Email"
//                             currentSortKey={sortKey}
//                             currentSortOrder={sortOrder}
//                             onSortChange={onSortChange}
//                           />
//                           <SortableColumnHeader
//                             columnKey="phone"
//                             columnName="Phone Number"
//                             currentSortKey={sortKey}
//                             currentSortOrder={sortOrder}
//                             onSortChange={onSortChange}
//                           />
//                           <th>Action</th>
//                         </tr>
//                       </thead>
//                       <tbody className="table-light">
//                         {userHistory && userHistory.length > 0 && userHistory.some(item => item.user) ? (
//                           userHistory.map((userProperty, index) =>
//                             userProperty.user ? (
//                               <tr key={userProperty.user.id}>
//                                 <th />
//                                 <td>{index + 1}</td>
//                                 <td>{userProperty.user?.name}</td>
//                                 <td>{userProperty.user?.email}</td>
//                                 <td> +{userProperty.user?.country_code} {userProperty.user?.phone_number}</td>
//                                 <td>
//                                   <div className="d-flex gap-1 justify-content-center">
//                                     <Link to={`/properties/historyuser/${userProperty.user.id}?propertyId=${propertyView.id}&type=property`}
//                                       className="btn btn-sm btn-success"
//                                       title="View"
//                                     >
//                                       <Eye size={16} />
//                                     </Link>

//                                   </div>
//                                 </td>
//                               </tr>
//                             ) : null
//                           )
//                         ) : (
//                           <tr>
//                             <td colSpan="14" className="text-center py-4">
//                               No User History Found
//                             </td>
//                           </tr>
//                         )}
//                       </tbody>
//                     </table>
//                   </div>
//                   {!loading && (
//                     <PaginationComponent
//                       currentPage={page}
//                       totalPages={totalPages}
//                       startItem={startItem}
//                       endItem={endItem}
//                       totalCount={totalCount}
//                       perPage={perPage}
//                       onPageChange={handlePageChange}
//                       onPerPageChange={handlePerPageChange}
//                     />
//                   )}
//                 </div>
//               </section>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Propertyview;
