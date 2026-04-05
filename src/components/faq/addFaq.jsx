import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Layout from "../includes/Layout";
import { toast, ToastContainer } from "react-toastify";
import getAxiosInstance from "../../utils/axios.config";
import { getEmptyFields } from "get_input_empty_fields";
import OnChangeInput from "onchangeinput";
import { useDispatch, useSelector } from "react-redux";
import { get_faq_list, get_faq_by_id } from "../../utils/thunkApis";

function AddFAQ() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const isViewMode = location.pathname.includes("/faq/view");
  const is_edit = Boolean(id) && !isViewMode;

  const dispatch = useDispatch();
  const faqs = useSelector((state) => state.common.faqs?.data);

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(is_edit || isViewMode);

  const faqFormValidations = {
    question: {
      pattern: /^.{10,500}$/,
      errorMessage: {
        patternMsg: "Question must be between 10 and 500 characters"
      }
    },
    answer: {
      pattern: /^.{10,1000}$/,
      errorMessage: {
        patternMsg: "Answer must be between 10 and 1000 characters"
      }
    }
  };

  const { values, errors, handleChange, setErrors, setValues } = OnChangeInput(
    {
      question: "",
      answer: "",
    },
    faqFormValidations
  );

  const fetchFAQ = async () => {
    if ((is_edit || isViewMode) && id) {
      try {
        setInitialLoading(true);
        const faq = faqs?.find((f) => f.id === parseInt(id));
        if (faq) {
          populateFAQData(faq);
        } else {
          const res = await getAxiosInstance().get(`/faq_by_id/${id}`);
          const data = res?.data?.body;
          if (data) populateFAQData(data);
        }
        setInitialLoading(false);
      } catch (err) {
        toast.error("Failed to fetch FAQ details");
        setInitialLoading(false);
      }
    }
  };

  const populateFAQData = (data) => {
    const values = {
      question: data.question || "",
      answer: data.answer || ""
    };

    setValues(values);
  };

  useEffect(() => {
    if (is_edit || isViewMode) {
      dispatch(get_faq_by_id(id));
    }
  }, []);

  useEffect(() => {
    fetchFAQ();
  }, [is_edit, isViewMode, id, faqs]);

  const handleQuestionChange = (e) => {
    handleChange(e);
    const value = e.target.value;

    if (value) {
      if (
        faqFormValidations.question?.pattern &&
        !faqFormValidations.question.pattern.test(value)
      ) {
        setErrors((prev) => ({
          ...prev,
          question: faqFormValidations.question.errorMessage.patternMsg,
        }));
      } else {
        setErrors((prev) => ({ ...prev, question: undefined }));
      }
    } else {
      setErrors((prev) => ({ ...prev, question: "Question is required" }));
    }
  };

  const handleAnswerChange = (e) => {
    handleChange(e);
    const value = e.target.value;

    if (value) {
      if (
        faqFormValidations.answer?.pattern &&
        !faqFormValidations.answer.pattern.test(value)
      ) {
        setErrors((prev) => ({
          ...prev,
          answer: faqFormValidations.answer.errorMessage.patternMsg,
        }));
      } else {
        setErrors((prev) => ({ ...prev, answer: undefined }));
      }
    } else {
      setErrors((prev) => ({ ...prev, answer: "Answer is required" }));
    }
  };

  const validateForm = () => {
    const fieldLabels = {
      question: "Question",
      answer: "Answer"
    };

    let isValid = true;
    const newErrors = {};
    const requiredFields = ["question", "answer"];

    const emptyFields = getEmptyFields(values, requiredFields);
    emptyFields.forEach((field) => {
      newErrors[field] = `${fieldLabels[field]} is required`;
      isValid = false;
    });

    if (values.question && faqFormValidations.question?.pattern) {
      if (!faqFormValidations.question.pattern.test(values.question)) {
        newErrors.question = faqFormValidations.question.errorMessage.patternMsg;
        isValid = false;
      }
    }

    if (values.answer && faqFormValidations.answer?.pattern) {
      if (!faqFormValidations.answer.pattern.test(values.answer)) {
        newErrors.answer = faqFormValidations.answer.errorMessage.patternMsg;
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);

      const payload = {
        question: values.question,
        answer: values.answer
      };

      if (is_edit) {
        await getAxiosInstance().put(`/update_faq/${id}`, payload);
        toast.success("FAQ updated successfully");
      } else {
        await getAxiosInstance().post("/add_faq", payload);
        toast.success("FAQ added successfully");
      }

      dispatch(get_faq_list());

      setTimeout(() => {
        setLoading(false);
        navigate("/faq");
      }, 500);
    } catch (err) {
      const message = err?.response?.data?.message || `Failed to ${is_edit ? "update" : "add"} FAQ`;
      toast.error(message);
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/faq");
  };

  return (
    <>
      <Layout />
      <div className="app-content content">
        <div className="content-wrapper container-xxl p-0">
          <div className="content-header row mb-2">
            <div className="col-12">
              <h2>
                {isViewMode ? "View FAQ" : is_edit ? "Edit FAQ" : "Add FAQ"}
              </h2>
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
                          <div className="row">
                            <div className="col-md-12 mb-4">
                              <label className="form-label">Question <span className="text-danger">*</span></label>
                              <input
                                type="text"
                                name="question"
                                value={values.question}
                                onChange={handleQuestionChange}
                                className="form-control"
                                placeholder="Enter question"
                                disabled={isViewMode}
                                maxLength={500}
                              />
                              {errors.question && <span className="text-danger">{errors.question}</span>}
                            </div>

                            <div className="col-md-12 mb-4">
                              <label className="form-label">Answer <span className="text-danger">*</span></label>
                              <textarea
                                name="answer"
                                value={values.answer}
                                onChange={handleAnswerChange}
                                className="form-control"
                                placeholder="Enter answer"
                                rows={6}
                                disabled={isViewMode}
                                maxLength={1000}
                              />
                              {errors.answer && <span className="text-danger">{errors.answer}</span>}
                            </div>
                          </div>

                          {!isViewMode && (
                            <div className="d-flex justify-content-end mt-4">
                              <button type="button" onClick={handleCancel} className="btn btn-outline-secondary me-2">Cancel</button>
                              <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading && <span className="spinner-border spinner-border-sm me-1" role="status" />}
                                {is_edit ? "Update" : "Add"} FAQ
                              </button>
                            </div>
                          )}
                          {
                            isViewMode && (
                              <button
                                className="btn btn-outline-primary btn-sm"
                                onClick={() => navigate("/faq")}
                              >
                                ← Back to FAQ List
                              </button>
                            )
                          }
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

export default AddFAQ;