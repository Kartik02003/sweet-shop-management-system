import { Navigate } from "react-router-dom";
import { isAdmin } from "../services/auth";

import AdminDashboard from "./AdminDashboard";
import UserDashboard from "./UserDashboard";

const Dashboard = () => {
    return isAdmin() ? <AdminDashboard /> : <UserDashboard />;
};

export default Dashboard;
