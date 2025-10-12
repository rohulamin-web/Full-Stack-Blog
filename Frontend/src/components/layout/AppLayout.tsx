
import Footer from "./Footer";
import { Outlet } from "react-router";
import Header from "./Header";

function AppLayout() {
    return ( 
        <>
        <Header />
        <Outlet />
        <Footer />
        </>
     );
}

export default AppLayout;