import React, { useEffect, useState } from "react";
import Layout from "../includes/Layout";
import { useDispatch, useSelector } from "react-redux";
// import { getusers } from '../../apis/userApis'
import { findProperties } from "../../apis/propertyApis";
import { fetchDashboardData } from "../../apis/dashboardApi";
import { Users } from "react-feather";
import { Link } from "react-router-dom";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Home = React.memo(() => {
  const dispatch = useDispatch();
  const [userCount, setUserCount] = useState(0);
  const [propertyCount, setPropertyCount] = useState(0);
  const [lanlordCount, setLandlordCount] = useState(0);
  const [graphData, setGraphData] = useState([]);
  const [landlordGraph, setLandlordGraph] = useState([]);
  const dashboardData = useSelector((state) => state.dashboard.data);

  const getAllUsersAndProperties = async () => {
    try {
      const userRes = await dispatch(getusers(2));
      const landlordRes = await dispatch(getusers(1));
      const propertyRes = await dispatch(findProperties());
      const users = userRes?.payload || [];
      const properties = propertyRes?.payload || [];
      const landlords = landlordRes?.payload || [];
      console.log(userRes.payload, "/////////");
      setUserCount(users.length || 0);
      setLandlordCount(landlords.length || 0);
      setPropertyCount(properties.length || 0);

      const getMonthlyCount = (data) => {
        const months = Array.from({ length: 12 }, (_, i) => {
          const date = new Date();
          date.setMonth(date.getMonth() - (11 - i));
          return {
            month: date.toISOString().slice(0, 7),
            count: 0,
          };
        });
        data.forEach((item) => {
          const createdAt = item.createdAt || item.created_at;
          if (createdAt) {
            const month = new Date(createdAt).toISOString().slice(0, 7);
            const monthObj = months.find((m) => m.month === month);
            if (monthObj) monthObj.count++;
          }
        });
        return months;
      };
      const usersByMonth = getMonthlyCount(users);
      const propsByMonth = getMonthlyCount(properties);
      const mergedGraph = usersByMonth.map((userItem, idx) => ({
        month: userItem.month,
        users: userItem.count,
        properties: propsByMonth[idx]?.count || 0,
      }));
      setGraphData(mergedGraph);
      const dashboardRes = await dispatch(fetchDashboardData());
      const data = dashboardRes?.payload || {};
      setLandlordGraph(data.landlordGraph || []);
    } catch (error) {
      console.log("Error fetching users or properties:", error);
    }
  };

  useEffect(() => {
    getAllUsersAndProperties();
  }, []);

  return (
    <>
      <Layout />
      <div className="app-content content ">
        <div className="content-wrapper container-xxl p-0">
          <div className="content-header row"></div>
          <div className="content-body">
            <section id="dashboard-ecommerce">
              <div className="row match-height">
                <div className="col-xl-12 col-md-12 col-12">
                  <div className="card card-statistics">
                    <div className="card-header">
                      <h4 className="card-title">Statistics</h4>
                      {/* <div className="d-flex align-items-center">
                        <p className="card-text font-small-2 me-25 mb-0">
                          Updated 1 month ago
                        </p>
                      </div> */}
                    </div>
                    <div className="card-body py-0 linkd_div">
                      <div className="row ">
                        <div className="col-xl-3 col-sm-6 col-12 mb-2 mb-xl-0">
                          <Link to="/users">
                            <div className=" box-shadow-1 d-flex flex-row mb-2 px-1 py-1 rounded-2 w-100">
                              <div className="me-2">
                                <div className="avatar-content">
                                  <i className="ph ph-user"></i>
                                </div>
                              </div>
                              <div className="ms-auto text-end">
                                <h4 className="fw-bolder mb-0">{userCount}</h4>
                                <p className="card-text font-small-3 mb-0">
                                  Tenants
                                </p>
                              </div>
                            </div>
                          </Link>
                        </div>
                        <div className="col-xl-3 col-sm-6 col-12 mb-2 mb-xl-0">
                          <Link to="/landloard">
                            <div className=" box-shadow-1 d-flex flex-row mb-2 px-1 py-1 rounded-2 w-100">
                              <div className=" me-2">
                                <div className="avatar-content">
                                  <i className="ph ph-user-check"></i>
                                </div>
                              </div>
                              <div className="ms-auto text-end">
                                <h4 className="fw-bolder mb-0">
                                  {lanlordCount}
                                </h4>
                                <p className="card-text font-small-3 mb-0">
                                  Landlords
                                </p>
                              </div>
                            </div>
                          </Link>
                        </div>
                        <div className="col-xl-3 col-sm-6 col-12 mb-2 mb-xl-0">
                          <Link to="/properties">
                            <div className=" box-shadow-1 d-flex flex-row mb-2 px-1 py-1 rounded-2 w-100">
                              <div className=" me-2">
                                <div className="avatar-content">
                                  <i className="ph ph-warehouse"></i>
                                </div>
                              </div>
                              <div className="ms-auto text-end">
                                <h4 className="fw-bolder mb-0">
                                  {propertyCount}
                                </h4>
                                <p className="card-text font-small-3 mb-0">
                                  Properties
                                </p>
                              </div>
                            </div>
                          </Link>
                        </div>
                        <div className="col-xl-3 col-sm-6 col-12 mb-2 mb-xl-0">
                          <Link to="/blog">
                            <div className=" box-shadow-1 d-flex flex-row mb-2 px-1 py-1 rounded-2 w-100">
                              <div className=" me-2">
                                <div className="avatar-content">
                                  <i className="ph ph-newspaper"></i>
                                </div>
                              </div>
                              <div className="ms-auto text-end">
                                <h4 className="fw-bolder mb-0">
                                  {dashboardData?.blogsCount}
                                </h4>
                                <p className="card-text font-small-3 mb-0">
                                  Blogs
                                </p>
                              </div>
                            </div>
                          </Link>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-xl-3 col-sm-6 col-12 mb-2 mb-xl-0">
                          <Link to="/category">
                            <div className=" box-shadow-1 d-flex flex-row mb-2 px-1 py-1 rounded-2 w-100">
                              <div className="me-2">
                                <div className="avatar-content">
                                  <i className="ph ph-rows"></i>
                                </div>
                              </div>
                              <div className="ms-auto text-end">
                                <h4 className="fw-bolder mb-0">
                                  {dashboardData?.categoryCount}
                                </h4>
                                <p className="card-text font-small-3 mb-0">
                                  Category
                                </p>
                              </div>
                            </div>
                          </Link>
                        </div>
                        <div className="col-xl-3 col-sm-6 col-12 mb-2 mb-xl-0">
                          <Link to="/lease">
                            <div className=" box-shadow-1 d-flex flex-row mb-2 px-1 py-1 rounded-2 w-100">
                              <div className=" me-2">
                                <div className="avatar-content">
                                  <i className="ph ph-currency-circle-dollar"></i>
                                </div>
                              </div>
                              <div className="ms-auto text-end">
                                <h4 className="fw-bolder mb-0">
                                  {dashboardData?.leaseCount}
                                </h4>
                                <p className="card-text font-small-3 mb-0">
                                  Lease
                                </p>
                              </div>
                            </div>
                          </Link>
                        </div>
                        {/* <div className="col-xl-3 col-sm-6 col-12 mb-2 mb-xl-0">
                          <Link to="/preference">
                            <div className=" box-shadow-1 d-flex flex-row mb-2 px-1 py-1 rounded-2 w-100">
                              <div className=" me-2">
                                <div className="avatar-content">
                                  <i className="ph ph-receipt"></i>
                                </div>
                              </div>
                              <div className="ms-auto text-end">
                                <h4 className="fw-bolder mb-0">{dashboardData?.preferenceCount}</h4>
                                <p className="card-text font-small-3 mb-0">
                                  Preferences
                                </p>
                              </div>
                            </div>
                          </Link>
                        </div> */}
                        <div className="col-xl-3 col-sm-6 col-12 mb-2 mb-xl-0">
                          <Link to="/feature">
                            <div className=" box-shadow-1 d-flex flex-row mb-2 px-1 py-1 rounded-2 w-100">
                              <div className=" me-2">
                                <div className="avatar-content">
                                  <i className="ph ph-feather"></i>
                                </div>
                              </div>
                              <div className="ms-auto text-end">
                                <h4 className="fw-bolder mb-0">
                                  {dashboardData?.featureCount}
                                </h4>
                                <p className="card-text font-small-3 mb-0">
                                  Feature
                                </p>
                              </div>
                            </div>
                          </Link>
                        </div>
                        <div className="col-xl-3 col-sm-6 col-12 mb-2 mb-xl-0">
                          <Link to="/reported-landlords">
                            <div className=" box-shadow-1 d-flex flex-row mb-2 px-1 py-1 rounded-2 w-100">
                              <div className=" me-2">
                                <div className="avatar-content">
                                  <i className="ph ph-receipt"></i>
                                </div>
                              </div>
                              <div className="ms-auto text-end">
                                <h4 className="fw-bolder mb-0">
                                  {dashboardData?.landlordReviewCount}
                                </h4>
                                <p className="card-text font-small-3 mb-0">
                                  Landlord Reviews
                                </p>
                              </div>
                            </div>
                          </Link>
                        </div>
                        <div className="col-xl-3 col-sm-6 col-12 mb-2 mb-xl-0">
                          <Link to="/reported-users">
                            <div className=" box-shadow-1 d-flex flex-row mb-2 px-1 py-1 rounded-2 w-100">
                              <div className=" me-2">
                                <div className="avatar-content">
                                  <i className="ph ph-receipt"></i>
                                </div>
                              </div>
                              <div className="ms-auto text-end">
                                <h4 className="fw-bolder mb-0">
                                  {dashboardData?.tenantReviewCount}
                                </h4>
                                <p className="card-text font-small-3 mb-0">
                                  Tenant Reviews
                                </p>
                              </div>
                            </div>
                          </Link>
                        </div>
                        <div className="col-xl-3 col-sm-6 col-12 mb-2 mb-xl-0">
                          <Link to="/contact-us">
                            <div className=" box-shadow-1 d-flex flex-row mb-2 px-1 py-1 rounded-2 w-100">
                              <div className=" me-2">
                                <div className="avatar-content">
                                  <i className="ph ph-phone-call"></i>
                                </div>
                              </div>
                              <div className="ms-auto text-end">
                                <h4 className="fw-bolder mb-0">
                                  {dashboardData?.contactUsCount}
                                </h4>
                                <p className="card-text font-small-3 mb-0">
                                  Contact us
                                </p>
                              </div>
                            </div>
                          </Link>
                        </div>
                        <div className="col-xl-3 col-sm-6 col-12 mb-2 mb-xl-0">
                          <Link to="/subscribers">
                            <div className=" box-shadow-1 d-flex flex-row mb-2 px-1 py-1 rounded-2 w-100">
                              <div className=" me-2">
                                <div className="avatar-content">
                                  <i className="ph ph-credit-card"></i>
                                </div>
                              </div>
                              <div className="ms-auto text-end">
                                <h4 className="fw-bolder mb-0">
                                  {dashboardData?.subscribersCount}
                                </h4>
                                <p className="card-text font-small-3 mb-0">
                                  Subscriber
                                </p>
                              </div>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* ==== Monthly Graph Section ==== */}
            <section className="mt-3">
              <div className="row">
                {/* Users Chart */}
                <div className="col-xl-6 col-md-6">
                  <div className="card">
                    <div className="card-header">
                      <h4 className="card-title">Monthly Tenants</h4>
                    </div>
                    <div className="card-body">
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={graphData}>
                          <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
                          <XAxis dataKey="month" />
                          <YAxis
                            allowDecimals={false}
                            tickFormatter={(tick) =>
                              Number.isInteger(tick) ? tick : ""
                            }
                            domain={[0, "auto"]}
                          />
                          <Tooltip />
                          <Legend />
                          <Line
                            type="monotone"
                            dataKey="users"
                            stroke="#8884d8"
                            name="Tenants"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
                {/* Properties Chart */}
                <div className="col-xl-6 col-md-6">
                  <div className="card">
                    <div className="card-header">
                      <h4 className="card-title">Monthly Properties</h4>
                    </div>
                    <div className="card-body">
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={graphData}>
                          <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
                          <XAxis dataKey="month" />
                          <YAxis
                            allowDecimals={false}
                            tickFormatter={(tick) =>
                              Number.isInteger(tick) ? tick : ""
                            }
                            domain={[0, "auto"]}
                          />
                          <Tooltip />
                          <Legend />
                          <Line
                            type="monotone"
                            dataKey="properties"
                            stroke="#82ca9d"
                            name="Properties"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
                {/* Landlords Chart */}
                <div className="col-xl-12 col-md-12">
                  <div className="card">
                    <div className="card-header">
                      <h4 className="card-title">Monthly Landlords</h4>
                    </div>
                    <div className="card-body">
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={landlordGraph}>
                          <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
                          <XAxis dataKey="dataType" />
                          <YAxis
                            allowDecimals={false}
                            tickFormatter={(tick) =>
                              Number.isInteger(tick) ? tick : ""
                            }
                            domain={[0, "auto"]}
                          />
                          <Tooltip />
                          <Legend />
                          <Line
                            type="monotone"
                            dataKey="count"
                            stroke="#ff7300"
                            name="Landlords"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
      <div className="sidenav-overlay" />
      <div className="drag-target" />
    </>
  );
});
export default Home;
