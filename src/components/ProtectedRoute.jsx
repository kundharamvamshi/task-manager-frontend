import { getToken } from '../utils/auth';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
    const token = getToken();

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return children;    

};

export default ProtectedRoute;
