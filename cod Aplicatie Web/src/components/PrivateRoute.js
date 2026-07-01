import { Navigate } from 'react-router-dom';
import { auth } from '../firebase-config';
import { useAuthState } from 'react-firebase-hooks/auth';
import Loader from './Loader'; // trebuie să ai componenta asta

const PrivateRoute = ({ children }) => {
  const [user, loading, error] = useAuthState(auth);

  if (loading) return <Loader />;
  if (error) {
    console.error("Eroare autentificare:", error);
    return <Navigate to="/login" replace />;
  }
  if (!user) return <Navigate to="/login" replace />;

  return children;
};

export default PrivateRoute;
