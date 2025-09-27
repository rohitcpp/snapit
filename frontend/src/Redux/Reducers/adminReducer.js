import {
  ADMIN_LOGIN_REQUEST,
  ADMIN_LOGIN_SUCCESS,
  ADMIN_LOGIN_FAIL,
} from "../Actions/adminAction";

const initialState = {
  loading: false,
  error: null,
  isAdminAuthenticated: false,
  admin: null,
};

export const adminAuthReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADMIN_LOGIN_REQUEST:
      return { ...state, loading: true, error: null };
    case ADMIN_LOGIN_SUCCESS:
      // Also set isAuthUser and user for global state compatibility
      return {
        ...state,
        loading: false,
        isAdminAuthenticated: true,
        admin: action.payload,
        isAuthUser: true,
        user: action.payload,
      };
    case ADMIN_LOGIN_FAIL:
      return {
        ...state,
        loading: false,
        error: action.error,
        isAdminAuthenticated: false,
      };
    default:
      return state;
  }
};
