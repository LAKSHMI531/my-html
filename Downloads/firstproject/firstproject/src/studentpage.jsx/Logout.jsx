import React from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();
  React.useEffect(() => {
    // clear auth here
    navigate("/");
  }, []);
  return <p>Logging out...</p>;
};

export default Logout;
