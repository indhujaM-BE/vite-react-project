import {Navigate} from "react-router-dom";
function ProtectedRoute({children}){
    const isLoggedIn=localStorage.getItem("token");
    return isloggedIn? children:<navigate to="/login"/>;
}
<Route path="/dashboard"
element={
    <ProtectedRoute>
        <Dashboard/>
    </ProtectedRoute>
}
/>