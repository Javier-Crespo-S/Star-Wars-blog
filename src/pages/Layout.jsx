import { Outlet } from "react-router-dom"
import ScrollToTop from "../components/ScrollToTop"
import { Navbar } from "../components/Navbar"
import { CardDetailModal } from "../components/CardModal"


// Base component that maintains the navbar and footer throughout the page and the scroll to top functionality.
export const Layout = () => {
    return (
           <ScrollToTop>
                <Navbar />
                    <CardDetailModal />
                <Outlet />
           </ScrollToTop>)
}