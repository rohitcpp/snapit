import React, { useState } from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import Header from "../../../../Components/Header/Header";
import {
  clearError,
  updateCategoryAction,
} from "../../../../Redux/Actions/categoryAction";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useParams } from "react-router-dom";

const UpdateCategory = () => {
  const Location = useLocation();
  const { categoryId } = useParams();

  const dispatch = useDispatch();

  // Get initial category name from location state
  const [categoryName, setCategoryName] = useState(
    Location.state?.categoryName || ""
  );

  const { loading, success, error, message } = useSelector(
    (state) => state.adminUpdateCategory
  );

  //handel submit
  const handelUpdateCategorySubmit = (e) => {
    e.preventDefault();
    dispatch(updateCategoryAction(categoryId, { categoryName }));
  };

  if (error) {
    setInterval(() => {
      dispatch(clearError());
    }, 5000);
  }

  return (
    <>
      <Header />
      <Sidebar />
      <div className="dashboard-container">
        <div className="dashboard-sub-heading">
          <h1>Update Category</h1>
        </div>
        <div className="add-product-form-box">
          <form onSubmit={(e) => handelUpdateCategorySubmit(e)}>
            <div className="product-name">
              <input
                type="text"
                value={categoryName}
                placeholder="Category Name"
                required
                onChange={(e) => setCategoryName(e.target.value)}
              />
            </div>

            {/* Removed image upload section as per requirements */}
            {error ? (
              <div className="upload-error">
                <h1>{error}</h1>
              </div>
            ) : (
              ""
            )}

            {success ? (
              <div className="upload-error">
                <h1>{message}</h1>
              </div>
            ) : (
              ""
            )}
            <div className="add-product-form-btn">
              <button>Update Category</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default UpdateCategory;
