import { Link, NavLink, useLocation } from "react-router"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { setLogout } from "@/store/slices/authSlice";
import { clear } from "@/utils/storage";
import { addUser } from "@/store/slices/userSlice";

const Navbar = () => {
    const location = useLocation();
    const dispatch = useDispatch();
    const { user } = useSelector((state: RootState) => state.user)
    const handleLogout = () => {
        clear();
        dispatch(addUser(null));
        dispatch(setLogout(false));
    }
    return (
        (location.pathname !== "/login" && location.pathname !== "/register") && (

            <nav className="flex justify-between items-center h-16 px-10 md:px-20 sticky top-0 z-25 bg-[#4E8D9C]">
                <div className="text-2xl font-bold text-white">AI <span className="text-[#F7F6E5]">interview</span></div>
                <div>
                    {user &&
                        <ul className="hidden md:flex items-center gap-10">
                            <li >Dashboard</li>
                            <Link to="/start-interview">Start Interview</Link>
                            <li>Interview History</li>
                        </ul>
                    }
                </div>
                <div>
                    {user ?
                        <DropdownMenu>
                            <DropdownMenuTrigger>
                                <Avatar>
                                    <AvatarFallback>T</AvatarFallback>
                                </Avatar>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuGroup>
                                    <DropdownMenuItem>Profile</DropdownMenuItem>
                                    <DropdownMenuItem>Billing</DropdownMenuItem>
                                </DropdownMenuGroup>
                                <DropdownMenuSeparator />
                                <DropdownMenuGroup>
                                    <DropdownMenuItem>Team</DropdownMenuItem>
                                    <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        :
                        <NavLink to="/login" className="bg-white rounded-md p-2">Login</NavLink>}
                </div>
            </nav >
        )

    )
}

export default Navbar