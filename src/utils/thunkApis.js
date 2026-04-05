import { createAsyncThunk } from "@reduxjs/toolkit";
import getAxiosInstance from "./axios.config";


export const get_categories = createAsyncThunk(
  "fetch/get_categories",
  async (params, { rejectWithValue }) => {
    try {
      const response = await getAxiosInstance().get("/category_list", {
        params: {
          page: params?.page || 1,
          perPage: params?.perPage || 10,
          sortKey: params?.sortKey || "id",
          sortOrder: params?.sortOrder || "desc",
        },
      });

      if (response?.data?.body) {
        return response.data.body;
      } else {
        return { data: [], totalCount: 0 };
      }
    } catch (error) {
      console.log("Error fetching list:", error);

      return rejectWithValue({
        data: [],
        totalCount: 0,
        error: error.response?.data?.message || "Failed to fetch"
      });
    }
  }
);

export const get_category_by_id = createAsyncThunk(
  "fetch/get_category_by_id",
  async (id) => {
    try {
      const response = await getAxiosInstance().get(`/category_by_id/${id}`);
      return response?.data?.body;
    } catch (error) {
      console.log(error);
    }
  }
);
export const get_approved_status = createAsyncThunk(
  "fetch/get_approved_status",
  async (data) => {
    try {
      const response = await getAxiosInstance().put(`/approved_status`, data);
      return response?.data?.body;
    } catch (error) {
      console.log(error);
    }
  }
);

export const get_Rating_all = createAsyncThunk(
  "fetch/get_Rating_all",
  async (data, { rejectWithValue }) => {
    try {
      const response = await getAxiosInstance().get(`/tenatsRating/${data.id}`, {
        params: {
          page: data.page || 1,
          perPage: data.perPage || 10,
          sortKey: data.sortKey || "id",
          sortOrder: data.sortOrder || "desc",
        },
      });

      if (response?.data?.body) {
        return response.data;
      } else {
        return { body: [], pagination: {} };
      }
    } catch (error) {
      return rejectWithValue({
        body: [],
        pagination: {},
        error: error.response?.data?.message || "Failed to fetch ratings",
      });
    }
  }
);
export const get_rating_by_id = createAsyncThunk(
  "fetch/get_rating_by_id",
  async ({ id }) => {
    try {
      const response = await getAxiosInstance().get(`/get_rating_by_id/${id}`);
      return response?.data?.body;
    } catch (error) {
      console.log(error);
    }
  }
);
export const get_ratings = createAsyncThunk(
  "fetch/get_ratings",
  async (params, { rejectWithValue }) => {
    try {
      const response = await getAxiosInstance().get("/getAll_review", {
        params: {
          page: params?.page || 1,
          perPage: params?.perPage || 10,
          sortKey: params?.sortKey || "id",
          sortOrder: params?.sortOrder || "desc",
        },
      });

      if (response?.data?.body) {
        return response.data.body;
      } else {
        return { data: [], totalCount: 0 };
      }
    } catch (error) {
      console.log("Error fetching list:", error);

      return rejectWithValue({
        data: [],
        totalCount: 0,
        error: error.response?.data?.message || "Failed to fetch leases"
      });
    }
  }
);


export const get_property_rating_by_id = createAsyncThunk(
  "fetch/get_property_rating_by_id",
  async (data, { rejectWithValue }) => {
    try {
      const response = await getAxiosInstance().get(`/propertyRatings/${data.id}`, {
        params: {
          page: data.page || 1,
          perPage: data.perPage || 10,
          sortKey: data.sortKey || "id",
          sortOrder: data.sortOrder || "desc",
        },
      });
      console.log(response, "responseresponseresponsewwww")

      if (response?.data?.body) {
        return response.data;
      } else {
        return { body: [], pagination: {} };
      }
    } catch (error) {
      return rejectWithValue({
        body: [],
        pagination: {},
        error: error.response?.data?.message || "Failed to fetch ratings",
      });
    }
  }
);

export const get_features = createAsyncThunk(
  "fetch/get_features",
  async (params, { rejectWithValue }) => {
    try {
      const response = await getAxiosInstance().get("/feature_list", {
        params: {
          page: params?.page || 1,
          perPage: params?.perPage || 10,
          sortKey: params?.sortKey || "id",
          sortOrder: params?.sortOrder || "desc",
        },
      });

      if (response?.data?.body) {
        return response.data.body;
      } else {
        return { data: [], totalCount: 0 };
      }
    } catch (error) {
      console.log("Error fetching list:", error);

      return rejectWithValue({
        data: [],
        totalCount: 0,
        error: error.response?.data?.message || "Failed to fetch leases"
      });
    }
  }
);

export const get_feature_by_id = createAsyncThunk(
  "fetch/get_feature_by_id",
  async (id) => {
    try {
      const response = await getAxiosInstance().get(`/feature_by_id/${id}`);
      return response?.data?.body;
    } catch (error) {
      console.log(error);
    }
  }
);
export const get_user_history = createAsyncThunk(
  "fetch/get_user_history",
  async ({ id, ...params }, { rejectWithValue }) => {
    try {
      const response = await getAxiosInstance().get(`/userHistory/${id}`, {
        params: {
          page: params.page || 1,
          perPage: params.perPage || 10,
          sortKey: params.sortKey || "id",
          sortOrder: params.sortOrder || "desc",
        },
      });

      if (response?.data?.body) {
        console.log(response?.data?.body)
        return response.data.body;
      } else {
        return { data: [], totalCount: 0 };
      }
    } catch (error) {
      console.log("Error fetching user history:", error);
      return rejectWithValue({
        data: [],
        totalCount: 0,
        error: error.response?.data?.message || "Failed to fetch user history",
      });
    }
  }
);

export const get_all_user_history = createAsyncThunk(
  "fetch/get_all_user_history",
  async (historydata, { rejectWithValue }) => {
    console.log(historydata, "historydatahistorydata");
    try {
      const response = await getAxiosInstance().get(`/user_history_property/${historydata.id}`, {
        params: {
          page: historydata.page || 1,
          perPage: historydata.perPage || 10,
          sortKey: historydata.sortKey || "id",
          sortOrder: historydata.sortOrder || "desc",
        },
      });
      console.log(response, "response111111111111");

      if (response?.data?.body) {
        return response.data.body;
      } else {
        return { data: [], totalCount: 0 };
      }
    } catch (error) {
      console.log("Error fetching user history:", error);
      return rejectWithValue({
        data: [],
        totalCount: 0,
        error: error.response?.data?.message || "Failed to fetch user history",
      });
    }
  }
);

export const get_blogs = createAsyncThunk(
  "fetch/get_blogs",
  async (params, { rejectWithValue }) => {
    try {
      const response = await getAxiosInstance().get("/blog_list", {
        params: {
          page: params?.page || 1,
          perPage: params?.perPage || 10,
          sortKey: params?.sortKey || "id",
          sortOrder: params?.sortOrder || "desc",
        },
      });

      if (response?.data?.body) {
        return response.data.body;
      } else {
        return { data: [], totalCount: 0 };
      }
    } catch (error) {
      console.log("Error fetching list:", error);

      return rejectWithValue({
        data: [],
        totalCount: 0,
        error: error.response?.data?.message || "Failed to fetch"
      });
    }
  }
);

export const get_blog_by_id = createAsyncThunk(
  "fetch/get_blog_by_id",
  async (id) => {
    try {
      const response = await getAxiosInstance().get(`/blog_by_id/${id}`);
      return response?.data?.body;
    } catch (error) {
      console.log(error);
    }
  }
);

export const get_faq_list = createAsyncThunk(
  "fetch/get_faq_list",
  async (params, { rejectWithValue }) => {
    try {
      const response = await getAxiosInstance().get("/faq_list", {
        params: {
          page: params?.page || 1,
          perPage: params?.perPage || 10,
          sortKey: params?.sortKey || "id",
          sortOrder: params?.sortOrder || "desc",
        },
      });

      if (response?.data?.body) {
        return response.data.body;
      } else {
        return { data: [], totalCount: 0 };
      }
    } catch (error) {
      console.log("Error fetching list:", error);
      return rejectWithValue({
        data: [],
        totalCount: 0,
        error: error.response?.data?.message || "Failed to fetch"
      });
    }
  }
);

export const get_faq_by_id = createAsyncThunk(
  "fetch/get_faq_by_id",
  async (id) => {
    try {
      const response = await getAxiosInstance().get(`/faq_by_id/${id}`);
      return response?.data?.body;
    } catch (error) {
      console.log(error);
    }
  }
);

export const get_lease_list = createAsyncThunk(
  "fetch/get_lease_list",
  async (params, { rejectWithValue }) => {
    try {
      const response = await getAxiosInstance().get("/lease_list", {
        params: {
          page: params?.page || 1,
          perPage: params?.perPage || 10,
          sortKey: params?.sortKey || "id",
          sortOrder: params?.sortOrder || "desc",
        },
      });

      if (response?.data?.body) {
        return response.data.body;
      } else {
        return { data: [], totalCount: 0 };
      }
    } catch (error) {
      console.log("Error fetching list:", error);

      return rejectWithValue({
        data: [],
        totalCount: 0,
        error: error.response?.data?.message || "Failed to fetch leases"
      });
    }
  }
);
export const get_lease_by_id = createAsyncThunk(
  "fetch/get_lease_by_id",
  async (id) => {
    try {
      const response = await getAxiosInstance().get(`/lease_by_id/${id}`);
      return response?.data?.body;
    } catch (error) {
      console.log(error);
    }
  }
);
export const get_subscriber_list = createAsyncThunk(
  "fetch/get_subscriber_list",
  async (params, { rejectWithValue }) => {
    try {
      const response = await getAxiosInstance().get("/subscriber_list", {
        params: {
          page: params?.page || 1,
          perPage: params?.perPage || 10,
          sortKey: params?.sortKey || "id",
          sortOrder: params?.sortOrder || "desc",
        },
      });

      if (response?.data?.body) {
        return response.data.body;
      } else {
        return { data: [], totalCount: 0 };
      }
    } catch (error) {
      console.log("Error fetching list:", error);

      return rejectWithValue({
        data: [],
        totalCount: 0,
        error: error.response?.data?.message || "Failed to fetch leases"
      });
    }
  }
);

export const get_properties_list = createAsyncThunk(
  "fetch/get_properties_list",
  async (params, { rejectWithValue }) => {
    try {
      const response = await getAxiosInstance().get("/getProperties", {
        params: {
          page: params?.page || 1,
          perPage: params?.perPage || 10,
          sortKey: params?.sortKey || "id",
          sortOrder: params?.sortOrder || "desc",
        },
      });

      if (response?.data?.body) {
        return response.data.body;
      } else {
        return { data: [], totalCount: 0 };
      }
    } catch (error) {
      return rejectWithValue({
        data: [],
        totalCount: 0,
        error: error.response?.data?.message || "Failed to fetch leases"
      });
    }
  }
);
export const get_Preference = createAsyncThunk(
  "fetch/get_Preference",
  async (params, { rejectWithValue }) => {
    try {
      const response = await getAxiosInstance().get("/preference_list", {
        params: {
          page: params?.page || 1,
          perPage: params?.perPage || 10,
          sortKey: params?.sortKey || "id",
          sortOrder: params?.sortOrder || "desc",
        },
      });

      if (response?.data?.body) {
        return response.data.body;
      } else {
        return { data: [], totalCount: 0 };
      }
    } catch (error) {
      console.log("Error fetching list:", error);

      return rejectWithValue({
        data: [],
        totalCount: 0,
        error: error.response?.data?.message || "Failed to fetch leases"
      });
    }
  }
);

export const get_Preference_by_id = createAsyncThunk(
  "fetch/get_Preference_by_id",
  async (id) => {
    try {
      const response = await getAxiosInstance().get(`/preference_by_id/${id}`);
      return response?.data?.body;
    } catch (error) {
      console.log(error);
    }
  }
);

export const get_property_by_id = createAsyncThunk(
  'fetch/get_property_by_id',
  async ({ id }) => {
    try {
      const response = await getAxiosInstance().get(`/getProperty/${id}`);
      console.log(response, "responseresponseresponse");
      return response?.data?.body;
    } catch (error) {
      console.log(error);
    }
  }
);
export const get_user_detail = createAsyncThunk(
  'fetch/get_user_detail',
  async (id) => {
    try {
      const response = await getAxiosInstance().put(`/editprofile/${id}`);
      console.log(response, "responseresponseresponse");
      return response?.data?.body;
    } catch (error) {
      console.log(error);
    }
  }
);
export const get_user_View = createAsyncThunk(
  'fetch/get_user_View',
  async (params, { rejectWithValue }) => {
    try {
      const response = await getAxiosInstance().get(`/findone/${params.id}`, {
        params: {
          page: params.page,
          perPage: params.perPage,
          sortKey: params.sortKey,
          sortOrder: params.sortOrder
        }
      });
      return response?.data?.body;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to fetch categories');
    }
  });