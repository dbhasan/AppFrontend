import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthCheck = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("authenticated") === "true";

    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [navigate]); 

  return null; 
};

export default AuthCheck;
