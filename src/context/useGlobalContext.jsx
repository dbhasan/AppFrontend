import { createContext, useContext, useState, useEffect, useCallback } from "react";

const GlobalContext = createContext();

export const useGlobalContext = () => useContext(GlobalContext);

export const GlobalProvider = ({ children }) => {
  // State for modals and page
  const [activeModals, setActiveModals] = useState([]);
  const [page, setPage] = useState(1);
  const [authUser ,setAuthUser]=useState(JSON.parse(localStorage.getItem("user"))||{})

  const [userRole,setUserRole]=useState([])

console.log('log from global',userRole);

  // Open and close modals
  const openModal = (modalId) => setActiveModals((prev) => [...prev, modalId]);
  const closeModal = (modalId) =>
    setActiveModals((prev) => prev.filter((id) => id !== modalId));

  const logout = () => {
    window.location.href = '/login'; 
    localStorage.removeItem("authenticated");
    localStorage.removeItem("user");
  };
  return (
    <GlobalContext.Provider
      value={{
        activeModals,
        openModal,
        closeModal,
        page,
        setPage,
        logout,
        authUser,
        userRole,
        setUserRole
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};
