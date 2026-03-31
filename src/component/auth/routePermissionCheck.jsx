import { Navigate } from 'react-router-dom';
import useCheckRoutePermission from '../../hooks/routePermission';
import toast from 'react-hot-toast';

const ProtectedRoute = ({ children, requiredRight }) => {
  const hasPermission = useCheckRoutePermission(requiredRight);

  if (!hasPermission) {
    toast.error('You do not have permission to access this page.');
    return <Navigate to="/" />;
  }

  return children; 
};

export default ProtectedRoute;
