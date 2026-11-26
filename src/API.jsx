import {useState,useEffect} from "react";
export default function API(){
    const [users,setUsers]=useState([]);
    useEffect(()=>{
        fetch("https://dummyjson.com/users")
        .then((res)=>res.json())
        .then((data)=>setUsers(data.users));
    },[]);
    return(
        <div>
            <h2>User List</h2>
            {users.map((user)=>(
                <p key={user.id}>{user.firstName}</p>
            ))}
        </div>
    );
}