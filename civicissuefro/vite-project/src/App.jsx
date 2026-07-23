import { Routes,Route,Navigate } from "react-router"
import Login from "./pages/Login"
import Homepage from "./pages/Homepage"
import AdminDashboard from "./pages/AdminDashboard"
import UserDashboard from "./pages/UserDashboard";
import SuperAdminDashboard from "./pages/SuperAdminDashboard"
import Signup from "./pages/Signup"
import { checkAuth } from "./redux/authSlice"
import { useDispatch,useSelector } from "react-redux"
import { useEffect } from "react"
function App() {
 
  const {isAuthenticated,user,loading} = useSelector((state) => state.auth);
  const dispatch=useDispatch();

  useEffect(()=>{
    console.log("checkAuth called");
    dispatch(checkAuth());

  },[dispatch])

  console.log({
  loading,
  isAuthenticated,
  user,
  });

  if (loading) {
  return (
    <div className="flex justify-center items-center h-screen">
      Loading...
    </div>
  );
  }

  return (
    <>
    
    {/* <Routes>
      <Route path="/" element={<Homepage></Homepage>}></Route>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/home" />:<Login></Login>}></Route>
      <Route path="/signup" element={isAuthenticated ? <Navigate to="/home" />:<Signup></Signup>}></Route>
      <Route path="/home" element={isAuthenticated ?<Home></Home>:<Navigate to="/login" />}></Route>
    </Routes> */}

    <Routes>

      {/* Public Routes */}
      <Route path="/" element={<Homepage />} />

      <Route
        path="/login"
        element={
          isAuthenticated ? (
            user?.role === "admin" ? (
              <Navigate to="/admin" />
            ) : user?.role === "superadmin" ? (
              <Navigate to="/superadmin" />
            ) : (
              <Navigate to="/home" />
            )
          ) : (
            <Login />
          )
        }
      />

      <Route
        path="/signup"
        element={
          isAuthenticated ? (
            user?.role === "admin" ? (
              <Navigate to="/admin" />
            ) : user?.role === "superadmin" ? (
              <Navigate to="/superadmin" />
            ) : (
              <Navigate to="/home" />
            )
          ) : (
            <Signup />
          )
        }
      />

      {/* User Route */}
      <Route
        path="/home"
        element={
          isAuthenticated && user?.role === "user" ? (
            <UserDashboard />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      {/* Admin Route */}
      <Route
        path="/admin"
        element={
          isAuthenticated && user?.role === "admin" ? (
            <AdminDashboard />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      {/* Superadmin Route */}
      <Route
        path="/superadmin"
        element={
          isAuthenticated && user?.role === "superadmin" ? (
            <SuperAdminDashboard />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

    </Routes>
    </>
  )
}

export default App
