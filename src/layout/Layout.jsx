import Header from "../component/Header/Header";
import { Outlet } from "react-router-dom";


export default function Layout() {
    return (
        <>
            <Header />
            <Outlet />
        </>
    )
}