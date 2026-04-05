import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import Layout from "../includes/Layout";
import { useDispatch, useSelector } from "react-redux";
import { get_ratings } from "../../utils/thunkApis";
import { handleSortChange, calculatePaginationInfo } from "../../utils/common";
import { PaginationComponent, SortableColumnHeader } from "../../components/common/common";
import { Edit, Eye } from "react-feather";
import { Link } from "react-router-dom";

function Ratings() {
  const dispatch = useDispatch();
  const ratings = useSelector(state => state.common.ratings || []);
  const pagination = useSelector(state => state.common.ratings || {});
  console.log(ratings, "ratingsratings")
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [sortKey, setSortKey] = useState("id");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    fetchRatings();
  }, [page, perPage, sortKey, sortOrder]);

  const fetchRatings = async () => {
    try {
      setLoading(true);
      const resultAction = await dispatch(get_ratings({ page, perPage, sortKey, sortOrder }));
      if (get_ratings.rejected.match(resultAction)) {
        if (page > 1) setPage(1);
      }
      setLoading(false);
    } catch (error) {
      toast.error("Failed to fetch ratings");
      setLoading(false);
    }
  };

  const onSortChange = (key) => {
    const newSort = handleSortChange(key, sortKey, sortOrder);
    setSortKey(newSort.sortKey);
    setSortOrder(newSort.sortOrder);
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const handlePerPageChange = (e) => {
    const newPerPage = parseInt(e.target.value);
    setPerPage(newPerPage);
    setPage(1);
  };

  const filteredRatings = searchTerm
    ? ratings.filter(rating =>
      rating.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(rating.reviews).includes(searchTerm)
    )
    : ratings;

  const totalCount = pagination.totalCount || 0;
  const { totalPages, startItem, endItem } = calculatePaginationInfo(page, perPage, totalCount);
  const isEmptyState = !loading && filteredRatings.length === 0;

  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-wrapper container-xxl p-0">
          <div className="content-body">
            <section className="app-user-list">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h4 className="card-title">Ratings List</h4>
                  <input
                    type="text"
                    className="form-control w-25"
                    placeholder="Search ratings by description or value..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="card-datatable table-responsive pt-0">
                  <table className="user-list-table table">
                    <thead className="table-light">
                      <tr>
                        <th>Sr No.</th>
                        <SortableColumnHeader
                          columnKey="sender_id"
                          columnName="Rated By"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />
                        <SortableColumnHeader
                          columnKey="receiver_id"
                          columnName="Rated To"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />
                        <SortableColumnHeader
                          columnKey="description"
                          columnName="Description"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />
                        <SortableColumnHeader
                          columnKey="reviews"
                          columnName="Reviews"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />

                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody className="table-light">
                      {loading ? (
                        <tr>
                          <td colSpan="5" className="text-center py-4">
                            <div className="spinner-border text-primary" role="status" />
                          </td>
                        </tr>
                      ) : filteredRatings.length > 0 ? (
                        filteredRatings.map((rating, index) => (
                          <tr key={rating.id}>
                            <td>{(page - 1) * perPage + index + 1}</td>
                            <td>{rating.sender?.name || 'N/A'}</td>
                            <td>{rating.receiver?.name || 'N/A'}</td>
                            {/* <td>{rating.reviews}</td> */}
                            <td style={{
                              maxWidth: "200px",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis"
                            }} title={rating.description}>
                              {rating.description}
                            </td>
                            <td title={`${rating.reviews} stars`}>
                              {[...Array(5)].map((_, index) => (
                                <span
                                  key={index}
                                  style={{
                                    color: index < rating.reviews ? "#f5c518" : "#e4e5e9",
                                    fontSize: "24px", // 👈 Bigger stars!
                                    marginRight: "2px",
                                  }}
                                >
                                  ★
                                </span>
                              ))}
                            </td>
                            <td>
                              <div className="d-flex gap-1 justify-content-center">
                                <Link to={`/Ratings/RatingsView/${rating.id}?type=rating`}
                                  className="btn btn-sm btn-success"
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
                          <td colSpan="5" className="text-center py-4">No Ratings Found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                {!loading && filteredRatings.length > 0 && (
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
          </div>
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={1000}
        hideProgressBar
        closeOnClick
        rtl={false}
      />
    </>
  );
}

export default Ratings;
