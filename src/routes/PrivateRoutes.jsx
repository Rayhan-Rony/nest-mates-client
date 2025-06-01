import React, { useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";
import LoadingPage from "../pages/LoadingPage";
import Login from "../pages/Login";

const PrivateRoutes = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  console.log(user);
  // console.log(children);
  if (!loading) {
    return <LoadingPage></LoadingPage>;
  }
  if (!user) {
    return <Login></Login>;
  }
  return children;
};

export default PrivateRoutes;
