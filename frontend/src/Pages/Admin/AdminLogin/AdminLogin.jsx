import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { adminLoginAction } from "../../../Redux/Actions/adminAction";
import Loader from "../../../Components/Loader/Loader";
import "./AdminLogin.css";

const AdminLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAdminAuthenticated } = useSelector(
    (state) => state.adminAuth
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(adminLoginAction(email, password));
  };

  React.useEffect(() => {
    if (isAdminAuthenticated) {
      navigate("/admin/home");
    }
  }, [isAdminAuthenticated, navigate]);

  return (
    <div className="admin-login-container">
      {loading ? (
        <Loader LoadingName="Logging In..." />
      ) : (
        <form className="admin-login-form" onSubmit={handleSubmit}>
          <h2>Admin Login</h2>
          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <div className="error">{error}</div>}
          <button type="submit">Login</button>
        </form>
      )}
    </div>
  );
};

export default AdminLogin;
