import {useLocation} from "react-router-dom";
function Products(){
    const{search}=useLocation();
    const category=new URLSearchParams(search).get("category");
    return<h1>Category:{category}</h1>;
}
<Route path="/products"element={<products/>}/>