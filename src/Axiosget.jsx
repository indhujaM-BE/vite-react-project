import {useEffect,useState}from"react";
import axios from "axios";
export default function Axiosget(){
    const[users,setUsers]=useState([]);
    useEffect(()=>{
        fetchUsers();
    },[]);
    async function fetchUsers(){
        try{
            const response=await axios.get("https://dummyjson.com/users");
            setUsers(response.data.users);
        }
        catch(error){
            console.error(error.message);
        }
    }
    return(
        <div className="container mt-4">
            <h2>users</h2>
            {users.map((user)=>(
                <p key={user.id}>{user.firstName}{user.lastName}</p>
            ))}
        </div>
    );
}