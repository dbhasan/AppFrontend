import { useGlobalContext } from "../context/useGlobalContext";

export const useCheckUserRight = (right) => {
    const { userRole } = useGlobalContext();

    console.log(userRole?.some((rt) => rt?.right?.name == right));
    
    return userRole?.some((rt) => rt?.right?.name == right);

    
};

