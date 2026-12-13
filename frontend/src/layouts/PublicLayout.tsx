import { Outlet } from "react-router-dom";
import { PublicNavbar } from "../components/PublicNavbar";
import "../styles/landing.css";

export const PublicLayout = () => {
  return (
    <div className="public-layout">
      <PublicNavbar />
      <Outlet />
    </div>
  );
};