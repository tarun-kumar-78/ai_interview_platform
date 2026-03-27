import type { RootState } from "@/store/store"
import { useSelector } from "react-redux"
import { Navigate, Outlet } from "react-router"

const PublicRoutes = () => {
    const { isAuthenticated } = useSelector((state: RootState) => state.auth)
    return (
        isAuthenticated ? <Navigate to="/" replace /> : <Outlet />
    )
}

export default PublicRoutes