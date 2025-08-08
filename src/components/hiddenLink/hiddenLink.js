import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { Spinner } from "../loader/Loader";
// import Loader, { Spinner } from "../loader/Loader";

const ShowOnLogin = ({children}) => {
    const {isLoggedIn } = useSelector(
        (state) => state.auth
      );
      if(isLoggedIn){
        return children
      }else{
        return null
      }
}
export const ShowOnLogout = ({children}) => {
    const {isLoggedIn } = useSelector(
        (state) => state.auth
      );
      if(!isLoggedIn){
        return children
      }else{
        return null
      }
}

// export const PrivateRoute = () => {
  
//   const {isLoggedIn, isLoading} = useSelector((state) => state.auth);
// if (isLoading) {
//     return <Spinner/>; // Prevent redirection until auth check completes
//   }
//   return isLoggedIn ? <Outlet/> : <Navigate to="/login" />;

// }

// export const PublicRoute = () => {

//   const {isLoggedIn} = useSelector((state) => state.auth);

//   return !isLoggedIn ? <Outlet/> : <Navigate to="/" />;

// }

export const PrivateRoute = () => {
  const { isLoggedIn } = useSelector((state) => state.auth);
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" />;
};

export const PublicRoute = () => {
  const { isLoggedIn } = useSelector((state) => state.auth);
  return !isLoggedIn ? <Outlet /> : <Navigate to="/" />;
};

// export const AdminRoute = () => {
//   const { user, isLoggedIn } = useSelector((state) => state.auth);
  

//   if (!isLoggedIn) {
//     return <Spinner/>; // Prevent redirection until auth check completes
//   }

//   return user && user.role === "admin" ? <Outlet /> : <Navigate to="/" />;
// };



export const MainRoute = () => {
return (
  <>
  <div style={{minHeight: '100vh'}}>
    <Outlet/>
  </div>
  </>
)
};



export default ShowOnLogin;