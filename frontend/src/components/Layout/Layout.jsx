import "../../CSS/Layout.css";

import Navbar from "../Navbar/Navbar";
import Sidebar from "../Sidebar/Sidebar";
import Footer from "../Footer/Footer";

function Layout({ children }) {

    return (

        <div>

            <Sidebar />

            <div className="main-content">

                <Navbar />

                <main className="page-content">

                    {children}

                </main>

                <Footer />

            </div>

        </div>

    );

}

export default Layout;