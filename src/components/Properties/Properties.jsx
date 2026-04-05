import React, { useEffect, useState } from "react";
import Layout from "../includes/Layout";
import { useDispatch, useSelector } from "react-redux";
import { get_properties_list, get_categories, get_lease_list } from "../../utils/thunkApis";
import { Eye } from "react-feather";
import { Link } from "react-router-dom";
import { handleSortChange, calculatePaginationInfo } from "../../utils/common";
import {
  PaginationComponent,
  SortableColumnHeader,
} from "../../components/common/common";

const IMAGE_URL = import.meta.env.VITE_BASE_IMAGE_URL;

function Properties() {
  const dispatch = useDispatch();
  const properties = useSelector((state) => state.common.properties?.data || []);
  const pagination = useSelector((state) => state.common.properties || {});
  const categories = useSelector((state) => state.common.categories?.data || []);
  const leases = useSelector((state) => state.common.leases?.data || []);

  const [loading, setLoading] = useState(true);
  const [sortKey, setSortKey] = useState("id");
  const [sortOrder, setSortOrder] = useState("DESC");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const [leaseTerm, setLeaseTerm] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [furnishedStatus, setFurnishedStatus] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProperties, setFilteredProperties] = useState([]);

  const getAllProperties = async () => {
    try {
      setLoading(true);
      const resultAction = await dispatch(
        get_properties_list({
          page,
          perPage,
          sortKey,
          sortOrder,
        })
      );
      console.log(resultAction)
      if (get_properties_list.rejected.match(resultAction)) {
        if (page > 1) {
          setPage(1);
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    dispatch(get_categories());
    dispatch(get_lease_list());
  }, []);

  useEffect(() => {
    getAllProperties();
  }, [page, perPage, sortKey, sortOrder]);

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

  useEffect(() => {
    if (properties) {
      setFilteredProperties(properties);
    }
  }, [properties]);

  // useEffect(() => {
  //   const filtered = properties?.filter((property) => {
  //     const matchSearch =
  //       searchTerm === "" ||
  //       property.property_name
  //         ?.toLowerCase()
  //         .includes(searchTerm.toLowerCase()) ||
  //       property.property_type
  //         ?.toLowerCase()
  //         .includes(searchTerm.toLowerCase()) ||
  //       property.furnished_status
  //         ?.toLowerCase()
  //         .includes(searchTerm.toLowerCase()) ||
  //       property.bathrooms?.toString().includes(searchTerm) ||
  //       property.bedrooms?.toString().includes(searchTerm);
  //     const matchType =
  //       propertyType === "" || property.property_type === parseInt(propertyType);
  //     const matchFurnished =
  //       furnishedStatus === "" || property.furnished_status === furnishedStatus;
  //     const matchLease = leaseTerm === "" || property.lease_terms === parseInt(leaseTerm);

  //     return matchSearch && matchType && matchFurnished && matchLease;
  //   });
  //   setFilteredProperties(filtered);
  // }, [searchTerm, propertyType, furnishedStatus, leaseTerm, properties]);

  useEffect(() => {
    const filtered = properties?.filter((property) => {
      const matchSearch =
        searchTerm === "" ||
        property.property_name
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        property.property_size?.toString().includes(searchTerm) ||
        property.property_price?.toString().includes(searchTerm) ||
        property.bathrooms?.toString().includes(searchTerm) ||
        property.bedrooms?.toString().includes(searchTerm);
      const matchType =
        propertyType === "" || property.property_type === parseInt(propertyType);
      const matchFurnished =
        furnishedStatus === "" || property.furnished_status === furnishedStatus;
      const matchLease = leaseTerm === "" || property.lease_terms === parseInt(leaseTerm);

      return matchSearch && matchType && matchFurnished && matchLease;
    });
    setFilteredProperties(filtered);
  }, [searchTerm, propertyType, furnishedStatus, leaseTerm, properties]);


  const totalCount = pagination?.pagination?.total || 0;
  const { totalPages, startItem, endItem } = calculatePaginationInfo(page, perPage, totalCount);



  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-wrapper container-xxl p-0">
          <div className="content-body">
            <section className="app-user-list">
              <div className="card p-2">
                <div className="row mt-1">
                  <div className="col-md-9 mb-2">
                    <div className="row">
                      <div className="col-md-4">
                        <div className="selected_aro position-relative">
                          <select
                            className="form-control"
                            value={propertyType}
                            onChange={(e) => setPropertyType(e.target.value)}
                          >
                            <option value="">Select Property</option>
                            {categories?.map((category, index) => (
                              <option key={index} value={category.id}>
                                {category.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="col-md-4">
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
                      <div className="col-md-4">
                        <div className="selected_aro position-relative">
                          <select
                            className="form-control"
                            value={leaseTerm}
                            onChange={(e) => setLeaseTerm(e.target.value)}
                          >
                            <option value="">Select Lease Term</option>
                            {leases?.map((lease, index) => (
                              <option key={index} value={lease.id}>
                                {lease.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3 mb-2 d-flex">
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="Search by name, price, size,.."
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
                      {loading ? (
                        <tr>
                          <td colSpan="8" className="text-center py-4">
                            <div className="spinner-border text-primary" role="status">
                              <span className="visually-hidden">Loading...</span>
                            </div>
                          </td>
                        </tr>
                      ) : filteredProperties.length > 0 ? (
                        filteredProperties.map((property, index) => (
                          <tr key={property.id}>
                            <td>{(page - 1) * perPage + index + 1}</td>
                            <td>{property.property_name}</td>
                            <td>{'$' + property.property_price}</td>
                            <td>{property.property_size + ' sq ft'}</td>
                            <td>{property.bathrooms}</td>
                            <td>{property.bedrooms}</td>
                            <td>{property.furnished_status}</td>
                            <td>{property?.lease?.name || ""}</td>
                            <td>
                              <div
                              >
                                <Link
                                  to={`/properties/properties-view/${property.id}?type=property`}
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
                          <td colSpan="8" className="text-center py-4">No Properties Found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {!loading && filteredProperties.length > 0 && (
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
    </>
  );
}

export default Properties;