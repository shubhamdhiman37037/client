import { createSlice } from "@reduxjs/toolkit";
import { get_blog_by_id, get_blogs, get_categories, get_category_by_id, get_faq_by_id, get_faq_list, get_feature_by_id, get_features, get_lease_by_id, get_lease_list, get_subscriber_list ,get_properties_list , get_property_by_id, get_user_View , get_Preference , get_Preference_by_id , get_user_history , get_all_user_history, get_user_detail, get_ratings, get_rating_by_id, get_Rating_all, get_property_rating_by_id} from "../../../utils/thunkApis";

const initialState = {
    categories: [],
    category: {},
    prefernces: [],
    userHistory: [],
    propertyRatings:[],
    history: [],
    ratings:[],
    rating:{},
    userRating:[],
    prefernce: {},
    features: [],
    feature: {},
    blogs: [],
    blog: {},
    faqs: [],
    faq: {},
    leases: [],
    lease: {},
    subscribers: [],
    properties: [],
    propertyView: {},
    user: {},
    userDetail: {},
    categoryLoadingState: 'idle', // 'idle', 'pending', 'fulfilled', 'rejected'
    featureLoadingState: 'idle',
    blogLoadingState: 'idle',
    faqLoadingState: 'idle',
    leaseLoadingState: 'idle',
    subscriberLoadingState: 'idle',
    propertyLoadingState: 'idle',
}

const commonSlice = createSlice({
    name: 'common',
    initialState,
    reducers: {
    },
    extraReducers: (builder) => {
        // Categories
        builder.addCase(get_categories.pending, (state) => {
            state.categoryLoadingState = 'pending';
        });
        builder.addCase(get_categories.fulfilled, (state, action) => {
            state.categories = action.payload;
            state.categoryLoadingState = 'fulfilled';
        });
        builder.addCase(get_categories.rejected, (state) => {
            state.categoryLoadingState = 'rejected';
            state.categories = { data: [] };
        });
        builder.addCase(get_category_by_id.fulfilled, (state, action) => {
            state.category = action.payload;
        });
        // Features
        builder.addCase(get_features.pending, (state) => {
            state.featureLoadingState = 'pending';
        });
        builder.addCase(get_features.fulfilled, (state, action) => {
            state.features = action.payload;
            state.featureLoadingState = 'fulfilled';
        });
        builder.addCase(get_features.rejected, (state) => {
            state.featureLoadingState = 'rejected';
            state.features = { data: [] };
        });
        builder.addCase(get_feature_by_id.fulfilled, (state, action) => {
            state.feature = action.payload;
        });
        // Blogs
        builder.addCase(get_blogs.pending, (state) => {
            state.blogLoadingState = 'pending';
        });
        builder.addCase(get_blogs.fulfilled, (state, action) => {
            state.blogs = action.payload;
            state.blogLoadingState = 'fulfilled';
        });
        builder.addCase(get_blogs.rejected, (state) => {
            state.blogLoadingState = 'rejected';
            state.blogs = { data: [] };
        });
        builder.addCase(get_blog_by_id.fulfilled, (state, action) => {
            state.blog = action.payload;
        });
        // FAQs
        builder.addCase(get_faq_list.pending, (state) => {
            state.faqLoadingState = 'pending';
        });
        builder.addCase(get_faq_list.fulfilled, (state, action) => {
            state.faqs = action.payload;
            state.faqLoadingState = 'fulfilled';
        });
        builder.addCase(get_faq_list.rejected, (state) => {
            state.faqLoadingState = 'rejected';
            state.faqs = { data: [] };
        });
        builder.addCase(get_faq_by_id.fulfilled, (state, action) => {
            state.faq = action.payload;
        });
        // Leases
        builder.addCase(get_lease_list.pending, (state) => {
            state.leaseLoadingState = 'pending';
        });
        builder.addCase(get_lease_list.fulfilled, (state, action) => {
            state.leases = action.payload;
            state.leaseLoadingState = 'fulfilled';
        });
        builder.addCase(get_lease_list.rejected, (state) => {
            state.leaseLoadingState = 'rejected';
            state.leases = { data: [] };
        });
        
        builder.addCase(get_lease_by_id.fulfilled, (state, action) => {
            state.lease = action.payload;
        });

        // Subscribers
        builder.addCase(get_subscriber_list.pending, (state) => {
            state.subscriberLoadingState = 'pending';
        });
        builder.addCase(get_subscriber_list.fulfilled, (state, action) => {
            state.subscribers = action.payload;
            state.subscriberLoadingState = 'fulfilled';
        });
        builder.addCase(get_subscriber_list.rejected, (state) => {
            state.subscriberLoadingState = 'rejected';
            state.subscribers = { data: [] };
        });
        
        //Properties
        builder.addCase(get_properties_list.pending, (state) => {
            state.propertyLoadingState = 'pending';
        });
        builder.addCase(get_properties_list.fulfilled, (state, action) => {
            state.properties = action.payload;
            state.propertyLoadingState = 'fulfilled';
        });
        builder.addCase(get_properties_list.rejected, (state) => {
            state.propertyLoadingState = 'rejected';
            state.properties = { data: [] };
        });
        builder.addCase(get_property_by_id.fulfilled, (state, action) => {
            state.propertyView = action.payload;
        })
        // User
        builder.addCase(get_user_View.fulfilled, (state, action) => {
            state.user = action.payload;
        })
        builder.addCase(get_Preference.fulfilled, (state, action) => {
            state.prefernces = action.payload;
        })
        builder.addCase(get_Preference_by_id.fulfilled, (state, action) => {
            state.prefernce = action.payload;
        })

        // User detail
        builder.addCase(get_user_detail.fulfilled, (state, action) => {
            state.userDetail = action.payload;
        })

        // History
        builder.addCase(get_user_history.fulfilled, (state, action) => {
            state.history = action.payload;
        })
        builder.addCase(get_all_user_history.fulfilled, (state, action) => {
            state.userHistory = action.payload;
        })

        builder.addCase(get_ratings.fulfilled, (state, action) => {
            state.ratings = action.payload;
        })
        builder.addCase(get_rating_by_id.fulfilled, (state, action) => {
            state.rating = action.payload;
        })

        builder.addCase(get_Rating_all.fulfilled, (state, action) => {
            state.userRating = action.payload;
        })   
        builder.addCase(get_property_rating_by_id.fulfilled, (state, action) => {
            state.propertyRatings = action.payload;
        })
    }   
});

export default commonSlice.reducer;