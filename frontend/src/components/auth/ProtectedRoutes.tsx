import type { RootState } from "@/store/store"
import { useSelector } from "react-redux"
import { Navigate, Outlet } from "react-router"

const ProtectedRoutes = () => {
    const { isAuthenticated } = useSelector((state: RootState) => state.auth)
    console.log(isAuthenticated)
    return (
        !isAuthenticated ? <Navigate to="/" replace /> : <Outlet />
    )
}

export default ProtectedRoutes