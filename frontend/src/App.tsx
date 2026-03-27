import { BrowserRouter, Route, Routes } from "react-router"
import Register from "./pages/Register"
import Login from "./pages/Login"
import { Toaster } from "./components/ui/sonner"
import Home from "./pages/Home"
import StartInterview from "./pages/StartInterview"
import Navbar from "./components/ui/navbar/Navbar"
import { Provider } from 'react-redux'
import store from "./store/store"
import ProtectedRoutes from "./components/auth/ProtectedRoutes"
import PublicRoutes from "./components/auth/PublicRoutes"
const App = () => {
  return (
    <>
      <Toaster richColors position="top-right" />
      <Provider store={store}>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route element={<PublicRoutes />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>
            <Route path="/" element={<Home />} />
            <Route element={<ProtectedRoutes />}>
              <Route path="/start-interview" element={<StartInterview />} />
            </Route>
          </Routes>
        </BrowserRouter >
      </Provider>
    </>
  )
}

export default App