
import Footer from "../Footer";
import Navbar from "../Navbar";
import { Outlet } from "react-router";

function FrontLayout() {
    return ( 
        <>
        <Navbar />
        <Outlet />
        <Footer />
        </>
     );
}

export default FrontLayout;