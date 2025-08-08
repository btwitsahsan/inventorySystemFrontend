import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import axios from "axios";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkLoginStatus } from "./redux/features/auth/authSlice";
import Profile from "./pages/profile/Profile";
import { MainRoute, PrivateRoute, PublicRoute } from "./components/hiddenLink/hiddenLink";
import Loader from "./components/loader/Loader";
import Customers from "./pages/Customers/Customers";
// import Loader, { Spinner } from "./components/loader/Loader";

function App() {
 axios.defaults.withCredentials = true;
  const dispatch = useDispatch();

  const { loading } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(checkLoginStatus());
  }, [dispatch]);

  if (loading) {
    return <Loader />; // wait before rendering anything
  }
  return (
 <BrowserRouter>
      <ToastContainer />
      <Header />
      <Routes>
        <Route element={<MainRoute/>}>
        {/* Private routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/customers" element={<Customers />} />
        </Route>

        {/* Public routes */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        </Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
