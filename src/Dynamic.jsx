import {Routes,Route,useParams} from "react-router-dom";
function Dynamic(){
    const {id}=useParams();
    return<h1>User ID:{id}</h1>;
}
<Route path="/user/:id" element={<User />}/>