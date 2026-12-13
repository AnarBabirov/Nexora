import { Sidebar } from "../components/Sidebar";
import { Header } from "../components/Header";
import { Outlet } from "react-router-dom";



export const MainLayout = () => {
    
   
    return (
        <div className="mainlayout" >
            <Sidebar />

            <div className="main-content">
                <Header />
                <Outlet />
            </div>
          
        </div>
    );
};
