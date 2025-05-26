import React, { useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";
import LoadingPage from "../pages/LoadingPage";

const PrivateRoutes = ({ children }) => {
  const { user } = useContext(AuthContext);
  console.log(user);
  if (!user) {
    return <LoadingPage></LoadingPage>;
  }
  return children;
};

export default PrivateRoutes;
