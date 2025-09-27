import axios from "axios";

export const ADMIN_LOGIN_REQUEST = "ADMIN_LOGIN_REQUEST";
export const ADMIN_LOGIN_SUCCESS = "ADMIN_LOGIN_SUCCESS";
export const ADMIN_LOGIN_FAIL = "ADMIN_LOGIN_FAIL";

export const adminLoginAction = (email, password) => async (dispatch) => {
  try {
    dispatch({ type: ADMIN_LOGIN_REQUEST });
    const { data } = await axios.post("/api/user/admin/login", { email, password });
    dispatch({ type: ADMIN_LOGIN_SUCCESS, payload: data.admin });
  } catch (error) {
    dispatch({
      type: ADMIN_LOGIN_FAIL,
      error: error.response?.data?.message || "Login failed",
    });
  }
};
