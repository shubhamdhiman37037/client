import React, { useEffect, useState } from "react";
import Layout from "../includes/Layout";
import { useDispatch, useSelector } from "react-redux";
import { get_user_history } from "../../utils/thunkApis";
import { Eye, Trash } from "react-feather";
import { Link, useParams } from "react-router-dom";
import { handleSortChange, calculatePaginationInfo } from "../../utils/common";
import {
    PaginationComponent,
    SortableColumnHeader,
} from "../../components/common/common";
import { toast } from "react-toastify";
import dummyPDF from "../../assets/app-assets/images/dummypdf/rent2lease.pdf";

const IMAGE_URL = import.meta.env.VITE_BASE_IMAGE_URL;

function UserHistory() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const history = useSelector((state) => state.common.history?.history || []);
    const pagination = useSelector((state) => state.common.history || {});

    const [loading, setLoading] = useState(true);
    const [sortKey, setSortKey] = useState("id");
    const [sortOrder, setSortOrder] = useState("DESC");
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [selectedPropertyId, setSelectedPropertyId] = useState(null);

    useEffect(() => {
        fetchUserHistory();
    }, [page, perPage, sortKey, sortOrder]);

    const fetchUserHistory = async () => {
        try {
            setLoading(true);
            const resultAction = await dispatch(
                get_user_history({
                    id,
                    page,
                    perPage,
                    sortKey,
                    sortOrder,
                })
            );
            if (get_user_history.rejected.match(resultAction)) {
                if (page > 1) {
                    setPage(1);
                }
            }
            setLoading(false);
        } catch (error) {
            toast.error("Failed to fetch user history");
            setLoading(false);
        }
    };

    const onSortChange = (key) => {
        const newSort = handleSortChange(key, sortKey, sortOrder);
        setSortKey(newSort.sortKey);
        setSortOrder(newSort.sortOrder);
        setPage(1);
    };

    const handleCancel = () => {
        setShowModal(false);
        setSelectedPropertyId(null);
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
    };

    const handlePerPageChange = (e) => {
        const newPerPage = parseInt(e.target.value);
        setPerPage(newPerPage);
        setPage(1);
    };
    const handlePDFDownload = (e, property) => {
        if (property.pdf_Upload) {
            return;
        } else {
            e.preventDefault();
            const link = document.createElement('a');
            link.href = dummyPDF;
            link.download = 'property_report.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    // Filter the history based on search term
    const filteredHistory = searchTerm
        ? history?.filter(property =>
            property.property?.property_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (property.startdate && new Date(property.startdate).toLocaleDateString().includes(searchTerm)) ||
            (property.enddate && new Date(property.enddate).toLocaleDateString().includes(searchTerm)) ||
            (property.totalAmount && property.totalAmount.toString().includes(searchTerm))
        )
        : history || [];
    console.log(filteredHistory)
    const totalCount = pagination.totalCount || 0;
    const { totalPages, startItem, endItem } = calculatePaginationInfo(page, perPage, totalCount);

    const isEmptyState = !loading && (!filteredHistory || filteredHistory.length === 0);

    return (
        <>
            <Layout />
            <div className="app-content content">
                <div className="content-overlay" />
                <div className="header-navbar-shadow" />
                <div className="content-wrapper container-xxl p-0">
                    <div className="content-header row">
                        <div className="content-header-left col-md-9 col-12 mb-2">
                            {/* <h4 className="card-title">User History</h4> */}
                        </div>
                    </div>
                    <div className="content-body">
                        <section className="app-user-list">
                            <div className="card">
                                <div className="card-header">
                                    <h4 className="card-title">Property History</h4>
                                    <div className="p-2 col-md-3" style={{ display: "flex" }}>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Search property history..."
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
                                                    columnKey="property_name"
                                                    columnName="Property Name"
                                                    currentSortKey={sortKey}
                                                    currentSortOrder={sortOrder}
                                                    onSortChange={onSortChange}
                                                />
                                                <th>Start Date</th>
                                                <th>End Date</th>
                                                <th>Total Amount</th>
                                                {/* <th>Document</th> */}
                                                <th>Action</th>
                                            </tr>
                                        </thead>

                                        <tbody className="table-light">
                                            {loading ? (
                                                <tr>
                                                    <td colSpan="6" className="text-center py-4">
                                                        <div className="spinner-border text-primary" role="status">
                                                            <span className="visually-hidden">Loading...</span>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ) : filteredHistory.length > 0 ? (
                                                filteredHistory.map((property, index) => (
                                                    <tr key={property.id}>
                                                        <td>{(page - 1) * perPage + index + 1}</td>
                                                        <td>{property?.property?.property_name || "-"}</td>
                                                        <td>{property.startdate ? new Date(property.startdate).toLocaleDateString() : "-"}</td>
                                                        <td>{property.enddate ? new Date(property.enddate).toLocaleDateString() : "-"}</td>
                                                        <td>{property.totalAmount ? `₹${property.totalAmount}` : "-"}</td>
                                                        {/* <td>
                                                            <a
                                                                href={property.pdf_Upload || "#"}
                                                                className="btn btn-sm btn-outline-primary"
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                onClick={(e) => handlePDFDownload(e, property)}
                                                                download={property.pdf_Upload ? true : false}
                                                            >
                                                                Download PDF
                                                            </a>
                                                        </td> */}
                                                        <td>
                                                            <div>
                                                                <Link
                                                                    to={`/users/history/propertyView/${property.property?.id}?type=history`}
                                                                    className="btn btn-sm theme-view"
                                                                    title="View"
                                                                >
                                                                    <Eye size={16} />
                                                                </Link>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="6" className="text-center py-4">No History Found</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                {/* {!loading && filteredHistory.length > 0 && (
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

            {showModal && (
                <div
                    className="modal fade show d-block"
                    tabIndex="-1"
                    role="dialog"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Confirm Delete</h5>
                                <button
                                    type="button"
                                    className="close"
                                    onClick={handleCancel}
                                    style={{ border: "0px" }}
                                >
                                    <span style={{ fontSize: "20px" }}>&times;</span>
                                </button>
                            </div>
                            <div className="modal-body">
                                <p>Are you sure you want to delete this property?</p>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-success"
                                    onClick={handleCancel}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={() => {/* handleConfirmDelete would go here */ }}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default UserHistory;








// import React, { useEffect, useState } from "react";
// import Layout from "../includes/Layout";
// import { useDispatch, useSelector } from "react-redux";
// import { get_user_history } from "../../utils/thunkApis";
// import { Eye, Trash } from "react-feather";
// import { Link, useParams } from "react-router-dom";
// import { handleSortChange, calculatePaginationInfo } from "../../utils/common";
// import {
//     PaginationComponent,
//     SortableColumnHeader,
// } from "../../components/common/common";
// import { toast } from "react-toastify";
// import dummyPDF from "../../assets/app-assets/images/dummypdf/rent2lease.pdf"; // Adjust the path as needed based on your project structure

// const IMAGE_URL = import.meta.env.VITE_BASE_IMAGE_URL;

// function UserHistory() {
//     const { id } = useParams();
//     const dispatch = useDispatch();
//     const history = useSelector((state) => state.common.history?.user_histories || []);
//     const pagination = useSelector((state) => state.common.history || {});

//     const [loading, setLoading] = useState(true);
//     const [sortKey, setSortKey] = useState("id");
//     const [sortOrder, setSortOrder] = useState("DESC");
//     const [page, setPage] = useState(1);
//     const [perPage, setPerPage] = useState(10);
//     const [searchTerm, setSearchTerm] = useState("");
//     const [showModal, setShowModal] = useState(false);
//     const [selectedPropertyId, setSelectedPropertyId] = useState(null);

//     useEffect(() => {
//         fetchUserHistory();
//     }, [page, perPage, sortKey, sortOrder]);

//     const fetchUserHistory = async () => {
//         try {
//             setLoading(true);
//             const resultAction = await dispatch(
//                 get_user_history({
//                     id,
//                     page,
//                     perPage,
//                     sortKey,
//                     sortOrder,
//                 })
//             );
//             if (get_user_history.rejected.match(resultAction)) {
//                 if (page > 1) {
//                     setPage(1);
//                 }
//             }
//             setLoading(false);
//         } catch (error) {
//             toast.error("Failed to fetch user history");
//             setLoading(false);
//         }
//     };

//     const onSortChange = (key) => {
//         const newSort = handleSortChange(key, sortKey, sortOrder);
//         setSortKey(newSort.sortKey);
//         setSortOrder(newSort.sortOrder);
//         setPage(1);
//     };

//     const handleCancel = () => {
//         setShowModal(false);
//         setSelectedPropertyId(null);
//     };

//     const handlePageChange = (newPage) => {
//         setPage(newPage);
//     };

//     const handlePerPageChange = (e) => {
//         const newPerPage = parseInt(e.target.value);
//         setPerPage(newPerPage);
//         setPage(1);
//     };
//     const handlePDFDownload = (e, property) => {
//         if (property.pdf_Upload) {
//             return;
//         } else {
//             e.preventDefault();
//             const link = document.createElement('a');
//             link.href = dummyPDF;
//             link.download = 'property_report.pdf';
//             document.body.appendChild(link);
//             link.click();
//             document.body.removeChild(link);
//         }
//     };

//     // Filter the history based on search term
//     const filteredHistory = searchTerm
//         ? history?.filter(property =>
//             property.property?.property_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//             (property.startdate && new Date(property.startdate).toLocaleDateString().includes(searchTerm)) ||
//             (property.enddate && new Date(property.enddate).toLocaleDateString().includes(searchTerm)) ||
//             (property.totalAmount && property.totalAmount.toString().includes(searchTerm))
//         )
//         : history || [];

//     const totalCount = pagination.totalCount || 0;
//     const { totalPages, startItem, endItem } = calculatePaginationInfo(page, perPage, totalCount);

//     const isEmptyState = !loading && (!filteredHistory || filteredHistory.length === 0);

//     return (
//         <>
//             <Layout />
//             <div className="app-content content">
//                 <div className="content-overlay" />
//                 <div className="header-navbar-shadow" />
//                 <div className="content-wrapper container-xxl p-0">
//                     <div className="content-header row">
//                         <div className="content-header-left col-md-9 col-12 mb-2">
//                             {/* <h4 className="card-title">User History</h4> */}
//                         </div>
//                     </div>
//                     <div className="content-body">
//                         <section className="app-user-list">
//                             <div className="card">
//                                 <div className="card-header">
//                                     <h4 className="card-title">Property History</h4>
//                                     <div className="p-2 col-md-3" style={{ display: "flex" }}>
//                                         <input
//                                             type="text"
//                                             className="form-control"
//                                             placeholder="Search property history..."
//                                             value={searchTerm}
//                                             onChange={(e) => setSearchTerm(e.target.value)}
//                                         />
//                                     </div>
//                                 </div>

//                                 <div className="card-datatable table-responsive pt-0">
//                                     <table className="user-list-table table">
//                                         <thead className="table-light">
//                                             <tr>
//                                                 <th>Sr No.</th>
//                                                 <SortableColumnHeader
//                                                     columnKey="property_name"
//                                                     columnName="Property Name"
//                                                     currentSortKey={sortKey}
//                                                     currentSortOrder={sortOrder}
//                                                     onSortChange={onSortChange}
//                                                 />
//                                                 <th>Start Date</th>
//                                                 <th>End Date</th>
//                                                 <th>Total Amount</th>
//                                                 <th>Document</th>
//                                                 <th>Action</th>
//                                             </tr>
//                                         </thead>

//                                         <tbody className="table-light">
//                                             {loading ? (
//                                                 <tr>
//                                                     <td colSpan="6" className="text-center py-4">
//                                                         <div className="spinner-border text-primary" role="status">
//                                                             <span className="visually-hidden">Loading...</span>
//                                                         </div>
//                                                     </td>
//                                                 </tr>
//                                             ) : filteredHistory.length > 0 ? (
//                                                 filteredHistory.map((property, index) => (
//                                                     <tr key={property.id}>
//                                                         <td>{(page - 1) * perPage + index + 1}</td>
//                                                         <td>{property.property?.property_name || "-"}</td>
//                                                         <td>{property.startdate ? new Date(property.startdate).toLocaleDateString() : "-"}</td>
//                                                         <td>{property.enddate ? new Date(property.enddate).toLocaleDateString() : "-"}</td>
//                                                         <td>{property.totalAmount ? `₹${property.totalAmount}` : "-"}</td>
//                                                         <td>
//                                                             <a
//                                                                 href={property.pdf_Upload || "#"}
//                                                                 className="btn btn-sm btn-outline-primary"
//                                                                 target="_blank"
//                                                                 rel="noopener noreferrer"
//                                                                 onClick={(e) => handlePDFDownload(e, property)}
//                                                                 download={property.pdf_Upload ? true : false}
//                                                             >
//                                                                 Download PDF
//                                                             </a>
//                                                         </td>
//                                                         <td>
//                                                             <div>
//                                                                 <Link
//                                                                     to={`/users/history/propertyView/${property.property?.id}?type=history`}
//                                                                     className="btn btn-sm theme-view"
//                                                                     title="View"
//                                                                 >
//                                                                     <Eye size={16} />
//                                                                 </Link>
//                                                             </div>
//                                                         </td>
//                                                     </tr>
//                                                 ))
//                                             ) : (
//                                                 <tr>
//                                                     <td colSpan="6" className="text-center py-4">No History Found</td>
//                                                 </tr>
//                                             )}
//                                         </tbody>
//                                     </table>
//                                 </div>

//                                 {!loading && filteredHistory.length > 0 && (
//                                     <PaginationComponent
//                                         currentPage={page}
//                                         totalPages={totalPages}
//                                         startItem={startItem}
//                                         endItem={endItem}
//                                         totalCount={totalCount}
//                                         perPage={perPage}
//                                         onPageChange={handlePageChange}
//                                         onPerPageChange={handlePerPageChange}
//                                     />
//                                 )}
//                             </div>
//                         </section>
//                     </div>
//                 </div>
//             </div>

//             {showModal && (
//                 <div
//                     className="modal fade show d-block"
//                     tabIndex="-1"
//                     role="dialog"
//                     style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
//                 >
//                     <div className="modal-dialog" role="document">
//                         <div className="modal-content">
//                             <div className="modal-header">
//                                 <h5 className="modal-title">Confirm Delete</h5>
//                                 <button
//                                     type="button"
//                                     className="close"
//                                     onClick={handleCancel}
//                                     style={{ border: "0px" }}
//                                 >
//                                     <span style={{ fontSize: "20px" }}>&times;</span>
//                                 </button>
//                             </div>
//                             <div className="modal-body">
//                                 <p>Are you sure you want to delete this property?</p>
//                             </div>
//                             <div className="modal-footer">
//                                 <button
//                                     type="button"
//                                     className="btn btn-success"
//                                     onClick={handleCancel}
//                                 >
//                                     Cancel
//                                 </button>
//                                 <button
//                                     type="button"
//                                     className="btn btn-danger"
//                                     onClick={() => {/* handleConfirmDelete would go here */ }}
//                                 >
//                                     Delete
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </>
//     );
// }

// export default UserHistory;