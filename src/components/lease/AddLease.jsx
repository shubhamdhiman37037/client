import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../includes/Layout";
import { toast, ToastContainer } from "react-toastify";
import getAxiosInstance from "../../utils/axios.config";
import { getEmptyFields } from "get_input_empty_fields";
import OnChangeInput from "onchangeinput";
import { useDispatch, useSelector } from "react-redux";
import { get_lease_list, get_lease_by_id } from "../../utils/thunkApis";
import { leaseFormValidations } from "../../validation/validations";

function AddLease() {
  const { id } = useParams();
  const navigate = useNavigate();
  const is_edit = Boolean(id);

  const dispatch = useDispatch();
  const leases = useSelector((state) => state.common.leases?.data);

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(is_edit);

  const { values, errors, handleChange, setErrors, setValues } = OnChangeInput(
    {
      name: "",
      status: "Active",
    },
    leaseFormValidations
  );

  const fetchLease = async () => {
    if (is_edit && id) {
      try {
        setInitialLoading(true);
        const lease = leases?.find((l) => l.id === parseInt(id));
        if (lease) {
          populateLeaseData(lease);
        } else {
          const res = await getAxiosInstance().get(`/lease_by_id/${id}`);
          const data = res?.data?.body;
          if (data) {
            populateLeaseData(data);
          }
        }
        setInitialLoading(false);
      } catch (err) {
        setInitialLoading(false);
      }
    }
  };

  const populateLeaseData = (data) => {
    setValues({
      name: data.name || "",
    });
  };

  useEffect(() => {
    if (is_edit) {
      dispatch(get_lease_by_id(id));
    }
  }, []);

  useEffect(() => {
    fetchLease();
  }, [is_edit, id, leases]);

  const validateForm = () => {
    const fieldLabels = {
      name: "Lease Name",
    };
    let isValid = true;
    const newErrors = {};
    const emptyFields = getEmptyFields(values);

    emptyFields.forEach((field) => {
      newErrors[field] = `${fieldLabels[field] || field} is required`;
      isValid = false;
    });

    if (values.name && leaseFormValidations.name.pattern) {
      if (!leaseFormValidations.name.pattern.test(values.name)) {
        newErrors.name = leaseFormValidations.name.errorMessage.patternMsg;
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const validateNameOnChange = (e) => {
    handleChange(e);
    if (e.target.value) {
      if (
        leaseFormValidations.name.pattern &&
        !leaseFormValidations.name.pattern.test(e.target.value)
      ) {
        setErrors((prev) => ({
          ...prev,
          name: leaseFormValidations.name.errorMessage.patternMsg,
        }));
      } else {
        setErrors((prev) => ({ ...prev, name: undefined }));
      }
    } else {
      setErrors((prev) => ({ ...prev, name: "Lease Name is required" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);
      const payload = {
        name: values.name,
      };

      if (is_edit) {
        await getAxiosInstance().put(`/update_lease/${id}`, payload);
        toast.success("Lease updated successfully");
        dispatch(get_lease_list());
      } else {
        await getAxiosInstance().post(`/add_lease`, payload);
        toast.success("Lease added successfully");
      }

      setTimeout(() => {
        setLoading(false);
        navigate("/lease");
      }, 500);
    } catch (err) {
      const message = err?.response?.data?.message || `Failed to ${is_edit ? "update" : "add"} lease`;
      toast.error(message);
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/lease");
  };

  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-wrapper container-xxl p-0">
          <div className="content-header row mb-2">
            <div className="col-12">
              <h2>{is_edit ? "Edit Lease" : "Add Lease"}</h2>
            </div>
          </div>
          <div className="content-body">
            <section>
              <div className="row">
                <div className="col-md-12">
                  <div className="card">
                    <div className="card-body">
                      {initialLoading ? (
                        <div className="text-center py-5">
                          <div className="spinner-border text-primary" role="status" />
                        </div>
                      ) : (
                        <form onSubmit={handleSubmit}>
                          <div className="mb-4">
                            <label className="form-label" htmlFor="name">
                              Lease Name <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              id="name"
                              name="name"
                              value={values.name}
                              onChange={validateNameOnChange}
                              className="form-control"
                              placeholder="Enter lease name"
                              maxLength={30}
                            />
                            {errors.name && (
                              <span className="text-danger">{errors.name}</span>
                            )}
                          </div>

                          <div className="d-flex justify-content-end mt-4">
                            <button
                              type="button"
                              onClick={handleCancel}
                              className="btn btn-outline-secondary me-2"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="btn btn-primary"
                              disabled={loading}
                            >
                              {loading && (
                                <span className="spinner-border spinner-border-sm me-1" role="status" />
                              )}
                              {is_edit ? "Update" : "Add"} Lease
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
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

export default AddLease;