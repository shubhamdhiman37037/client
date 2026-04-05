import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { LoadScript } from "@react-google-maps/api";
import { ToastContainer } from "react-toastify";
import Home from "./components/pages/Home";
import Login from "./components/pages/Login";
import Forgotpassword from "./components/pages/Forgotpassword";
import Profile from "./components/pages/Profile";
import ChangePassword from "./components/pages/ChangePassword";
import ViewProfile from "./components/pages/ViewProfile";
import Users from "./components/Users/Users";
import Userview from "./components/Users/Userview";
import Properties from "./components/Properties/Properties";
import Propertyview from "./components/Properties/Propertyview";
import Landloard from "./components/Properties/Landloard";
import Landloardview from "./components/Properties/Landloardview";
import AboutUs from "./components/cms/Aboutus";
// import Privacypol  icy from "./components/cms/Privacypolicy";
import Termsconditions from "./components/cms/Termsconditions";
import Contactus from "./components/contactus/Contactus";
import Contactusview from "./components/contactus/Contactusview";
import Reportedusers from "./components/report/Reportedusers";
import Reporteduserview from "./components/report/Reporteduserview";
import Favouriteproperties from "./components/favouriteProperties/Favouriteproperties";
import Favouritepropertyview from "./components/favouriteProperties/Favouritepropertyview";
import Category from "./components/category/category";
import AddCategory from "./components/category/addCategory";
import Feature from "./components/features/Features";
import AddFeature from "./components/features/AddFeatures";
import Blogs from "./components/blogs/Blogs";
import AddBlog from "./components/blogs/AddBlogs";
import FAQ from "./components/faq/faq";
import AddEditFAQ from "./components/faq/addFaq";
import Lease from "./components/lease/Lease";
import AddLease from "./components/lease/AddLease";
import Subscribers from "./components/subscriber/Subscribers";
import Preference from "./components/preference/Preference";
import AddPreference from "./components/preference/AddPreference";
import UserHistory from "./components/Users/UserHistory";
import UserRating from "./components/Users/UserRating";
import RatingView from "./components/ratings/RatingView";
import Ratings from "./components/ratings/Ratings";
import PropertyRatings from "./components/Properties/PropertyRatings";
import ViewBlog from "./components/blogs/viewBlogs";
import LandlordReview from "./components/report/LandlordReview";
import LandlordReviewView from "./components/report/LandlordReviewView";
// Lazy-loaded components
const PrivateComponent = lazy(() =>
  import("./components/pages/PrivateComponent"),
);

function App() {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <LoadScript
          googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}
          libraries={["places"]}
        >
          <Routes>
            {/* Protected Routes */}
            <Route element={<PrivateComponent />}>
              <Route path="/dashboard" element={<Home />} />

              {/* Users */}
              <Route path="/users" element={<Users />} />
              <Route path="/users/user-view/:id" element={<Userview />} />
              <Route
                path="/properties/historyuser/:id"
                element={<Userview />}
              />
              <Route path="/users/history/:id" element={<UserHistory />} />
              <Route
                path="/users/Ratings/rating/:id"
                element={<RatingView />}
              />
              <Route path="/users/Ratings/:id" element={<UserRating />} />

              {/* Properties */}
              <Route path="/properties" element={<Properties />} />
              <Route path="/landloard" element={<Landloard />} />
              <Route
                path="/properties/landloard-view/:id"
                element={<Landloardview />}
              />

              <Route path="/landloard/Ratings/:id" element={<UserRating />} />
              <Route
                path="/landloard/Ratings/rating/:id"
                element={<RatingView />}
              />

              <Route
                path="/landloard/landloard-view/:id"
                element={<Landloardview />}
              />
              <Route
                path="/subscriber/subscribers-view/:id"
                element={<Landloardview />}
              />
              <Route
                path="/landloard/properties-view/:id"
                element={<Propertyview />}
              />
              <Route path="/subscriber/Ratings/:id" element={<UserRating />} />
              <Route
                path="/subscriber/Ratings/rating/:id"
                element={<RatingView />}
              />

              <Route
                path="/properties/properties-view/:id"
                element={<Propertyview />}
              />
              <Route
                path="/subscriber/subscriber-view/:id"
                element={<Propertyview />}
              />
              <Route
                path="/users/history/propertyView/:id"
                element={<Propertyview />}
              />
              <Route path="/landloard/Ratings/:id" element={<UserRating />} />
              <Route
                path="/landloard/Ratings/rating/:id"
                element={<RatingView />}
              />
              <Route
                path="/properties/properties-view/Ratings/:id"
                element={<PropertyRatings />}
              />
              <Route
                path="/properties/properties-view/Ratings/ratingView/:id"
                element={<RatingView />}
              />
              {/* CMS Pages */}
              <Route path="/about-us" element={<AboutUs />} />
              {/* <Route path="/privacy-policy" element={<Privacypolicy />} /> */}
              <Route path="/terms-conditions" element={<Termsconditions />} />

              {/* Contact Us */}
              <Route path="/contact-us" element={<Contactus />} />
              <Route path="/contact-us/view/:id" element={<Contactusview />} />

              {/* Profile */}
              <Route path="/view-profile" element={<ViewProfile />} />
              <Route path="/edit-profile" element={<Profile />} />
              <Route path="/change-password" element={<ChangePassword />} />

              {/* Reports */}
              <Route path="/reported-users" element={<Reportedusers />} />
              <Route path="/reported-landlords" element={<LandlordReview />} />
              <Route
                path="/reported-users/view/:id"
                element={<Reporteduserview />}
              />
              <Route
                path="/reported-landlords/view/:id"
                element={<Reporteduserview />}
              />

              {/* Favorites */}
              <Route
                path="/favourite-properties"
                element={<Favouriteproperties />}
              />
              <Route
                path="/favourite-properties/view/:id"
                element={<Favouritepropertyview />}
              />

              {/* Categories */}
              <Route path="/category" element={<Category />} />
              <Route path="/category/add" element={<AddCategory />} />
              <Route path="/category/edit/:id" element={<AddCategory />} />

              {/* preference */}
              <Route path="/preference" element={<Preference />} />
              <Route path="/preference/add" element={<AddPreference />} />
              <Route path="/preference/edit/:id" element={<AddPreference />} />

              {/* Features */}
              <Route path="/feature" element={<Feature />} />
              <Route path="/feature/add" element={<AddFeature />} />
              <Route path="/feature/edit/:id" element={<AddFeature />} />

              {/* Lease */}
              <Route path="/lease" element={<Lease />} />
              <Route path="/lease/add" element={<AddLease />} />
              <Route path="/lease/edit/:id" element={<AddLease />} />

              {/* FAQ */}
              <Route path="/faq" element={<FAQ />} />
              <Route path="/faq/add" element={<AddEditFAQ />} />
              <Route path="/faq/edit/:id" element={<AddEditFAQ />} />
              <Route path="/faq/view/:id" element={<AddEditFAQ />} />

              {/* Blogs */}
              <Route path="/blog" element={<Blogs />} />
              <Route path="/blog/add" element={<AddBlog />} />
              <Route path="/blog/edit/:id" element={<AddBlog />} />
              <Route path="/blog/view/:id" element={<ViewBlog />} />

              {/* Subscibers */}
              <Route path="/subscribers" element={<Subscribers />} />
              <Route path="/subscriber/view/:id" element={<Userview />} />
            </Route>

            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/forget-password" element={<Forgotpassword />} />

            {/* rating */}
            <Route path="/Ratings" element={<Ratings />} />
            <Route path="/Ratings/RatingsView/:id" element={<RatingView />} />
            {/* Redirect unknown routes */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </LoadScript>
      </Suspense>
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

export default App;
