import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import Layout from "../includes/Layout";
import { useDispatch, useSelector } from "react-redux";
import { get_Rating_all } from "../../utils/thunkApis";
import { handleSortChange, calculatePaginationInfo } from "../../utils/common";
import {
  PaginationComponent,
  SortableColumnHeader,
} from "../../components/common/common";
import { Eye } from "react-feather";
import { Link, useNavigate, useParams } from "react-router-dom";

function UserRating() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const ratingState = useSelector((state) => state.common.userRating || []);
  const userRating = ratingState.body || [];
  const totalCount = ratingState?.pagination?.totalCount || 0;
  const [loading, setLoading] = useState(true);
  const queryParams = new URLSearchParams(location.search);
  const type = queryParams.get("type");
  const type1 = queryParams.get("type1");

  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [sortKey, setSortKey] = useState("id");
  const [sortOrder, setSortOrder] = useState("desc");



  const fetchRatings = async () => {
    try {
      setLoading(true);
      const data = {
        id,
        page,
        perPage,
        sortKey,
        sortOrder,
      }
      const resultAction = await dispatch(
        get_Rating_all(data)
      );
      if (get_Rating_all.rejected.match(resultAction)) {
        if (page > 1) setPage(1);
      }
    } catch (error) {
      toast.error("Failed to fetch ratings");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchRatings();
  }, [id, page, perPage, sortKey, sortOrder]);

  const onSortChange = (key) => {
    const newSort = handleSortChange(key, sortKey, sortOrder);
    setSortKey(newSort.sortKey);
    setSortOrder(newSort.sortOrder);
    setPage(1);
  };

  const handlePageChange = (newPage) => setPage(newPage);
  const handlePerPageChange = (e) => {
    const newPerPage = parseInt(e.target.value, 10);
    setPerPage(newPerPage);
    setPage(1);
  };

  const filteredRatings = searchTerm
    ? userRating.filter(
      (rating) =>
        rating.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        String(rating.reviews).includes(searchTerm)
    )
    : userRating;

  const { totalPages, startItem, endItem } = calculatePaginationInfo(
    page,
    perPage,
    totalCount
  );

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
                    placeholder="Search by review or rating value..."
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
                          columnKey="review"
                          columnName="Review"
                          currentSortKey={sortKey}
                          currentSortOrder={sortOrder}
                          onSortChange={onSortChange}
                        />
                        <SortableColumnHeader
                          columnKey="ratings"
                          columnName="Ratings"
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
                          <td colSpan="6" className="text-center py-4">
                            <div
                              className="spinner-border text-primary"
                              role="status"
                            />
                          </td>
                        </tr>
                      ) : filteredRatings.length > 0 ? (
                        filteredRatings.map((rating, index) => (
                          <tr key={rating.id}>
                            <td>{(page - 1) * perPage + index + 1}</td>
                            <td>{rating.sender?.name || "N/A"}</td>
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
                                    fontSize: "24px",
                                    marginRight: "2px",
                                  }}
                                >
                                  ★
                                </span>
                              ))}
                            </td>
                            <td>
                              {type1 === "subscriber" ? (
                                <div>
                                  <Link
                                    to={
                                      type === "users"
                                        ? `/subscriber/Ratings/rating/${rating.id}?type=users&type1=subscriber`
                                        : `/subscriber/Ratings/rating/${rating.id}?type=landloard&type1=subscriber`
                                    }
                                    className="btn btn-sm btn-success"
                                    title="View"
                                  >
                                    <Eye size={16} />
                                  </Link>
                                </div>
                              ) : (
                                <div>
                                  <Link
                                    to={
                                      type === "users"
                                        ? `/users/Ratings/rating/${rating.id}?type=users`
                                        : `/landloard/Ratings/rating/${rating.id}?type=landloard`
                                    }
                                    className="btn btn-sm btn-success"
                                    title="View"
                                  >
                                    <Eye size={16} />
                                  </Link>
                                </div>
                              )}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="text-center py-4">
                            No Ratings Found
                          </td>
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

export default UserRating;
