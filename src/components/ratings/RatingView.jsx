import React, { useEffect } from "react";
import Layout from "../includes/Layout";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { get_rating_by_id } from "../../utils/thunkApis";

function RatingView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryParams = new URLSearchParams(location.search);
  const type = queryParams.get("type");
  const type1 = queryParams.get("type1");

  const rating = useSelector((state) => state.common.rating);

  const getRating = async () => {
    try {
      await dispatch(get_rating_by_id({ id }));
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getRating();
  }, [id]);

  const previouspage = () => {
    if (type1 === "subscriber") {
      if (type === "users") {
        navigate(`/subscriber/Ratings/${rating?.sender_id}?type=users&type1=subscriber`);
      } else if (type === "landloard") {
        navigate(`/subscriber/Ratings/${rating?.receiver_id}?type=landloard&type1=subscriber`);
      }
    } else {
      if (type === "users") {
        navigate(`/users/Ratings/${rating?.sender_id}?type=user`);
      } else if (type === "landloard") {
        navigate(`/landloard/Ratings/${rating?.receiver_id}?type=landloard`);
      } else if (type === "propertyRating") {
        navigate(
          `/properties/properties-view/Ratings/${rating?.property_id}?type=propertyRating`
        );
      } else {
        navigate("/Ratings");
      }
    }
  };

  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-overlay" />
        <div className="header-navbar-shadow" />
        <div className="content-wrapper container-xxl p-0">
          <div className="content-body">
            <section className="app-user-edit">
              <div className="card">
                <div className="card-body">
                  <div className="tab-content">
                    <div
                      className="tab-pane active"
                      id="account"
                      role="tabpanel"
                    >
                      <form className="form-validate">
                        {type === "propertyRating" ? (
                          <h2 style={{ padding: "10px" }}>
                            Property Rating Details
                          </h2>
                        ) : (
                          <h2 style={{ padding: "10px" }}>
                            Rating Details
                          </h2>
                        )}
                        <div className="row">
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="sender">
                                Rated By
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Sender"
                                id="sender"
                                value={rating?.sender?.name || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="sender">
                                Rated By(Email)
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Sender"
                                id="sender"
                                value={rating?.sender?.email || ""}
                                readOnly
                              />
                            </div>
                          </div>
                          {type === "rating" && (
                            <div className="col-md-6">
                              <div className="mb-1">
                                <label
                                  className="form-label"
                                  htmlFor="receiver"
                                >
                                  Rated To
                                </label>
                                <input
                                  type="text"
                                  className="form-control"
                                  placeholder="Receiver"
                                  id="receiver"
                                  value={rating?.receiver?.name || ""}
                                  readOnly
                                />
                              </div>
                            </div>
                          )}

                          <div className="col-md-6">
                            <div className="mb-1">
                              <label className="form-label" htmlFor="reviews">
                                Ratings
                              </label>
                              <div style={{ position: "relative" }}>
                                <input
                                  type="text"
                                  className="form-control"
                                  // placeholder="Reviews"
                                  id="reviews"
                                  // value={rating?.reviews || ""}
                                  readOnly
                                  style={{ paddingRight: "30px" }} // Adds space for the stars
                                />
                                <div
                                  style={{
                                    position: "absolute",
                                    top: "50%",
                                    left: "0",
                                    right: "0",
                                    transform: "translateY(-50%)",
                                    pointerEvents: "none", // Prevents interfering with input
                                    fontSize: "20px",
                                  }}
                                >
                                  {[...Array(5)].map((_, index) => (
                                    <span
                                      key={index}
                                      style={{
                                        color:
                                          index < (rating?.reviews || 0)
                                            ? "#f5c518"
                                            : "#e4e5e9",
                                        marginRight: "2px",
                                      }}
                                    >
                                      ★
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-md-12">
                            <div className="mb-1">
                              <label
                                className="form-label"
                                htmlFor="description"
                              >
                                Review
                              </label>
                              <textarea
                                value={rating?.description || ""}
                                className="form-control"
                                rows={5}
                                disabled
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
          </div>
        </div>
      </div>
    </>
  );
}

export default RatingView;
