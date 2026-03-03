// Dashboard.jsx
import { Navigate } from "react-router-dom";
import { useGetProfileQuery } from "../store/api/authApi";

const Dashboard = () => {

  const { data, isLoading, error } = useGetProfileQuery();

  if (isLoading) return <h2>Loading...</h2>;
if (error) return <Navigate to="/login" />;
  return (
    <div>
      <h2>Welcome </h2>
    </div>
  );
};

export default Dashboard;