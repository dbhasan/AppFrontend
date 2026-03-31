import { useGlobalContext } from "../context/useGlobalContext";

const useCheckRoutePermission = (requiredRight) => {
    const { userRole } = useGlobalContext();

    const hasPermission = userRole?.some((rt) => rt.right?.name == requiredRight);

    return hasPermission;
};

export default useCheckRoutePermission;
