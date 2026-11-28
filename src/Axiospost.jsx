import {useState}from"react";
import axios from"axios";
export default function Axiospost(){
    const[firstName,setFirstName]=useState("");
    const[lastName,setLastName]=useState("");
    const[addedUser,setAddedUser]=useState(null);
    async function handleSubmit(event){
        event.preventDefault();
        try{
            const response=await axios.post("https://dummyjson.com/users/add",{firstName,lastName});
            setAddedUser(response.data);
        }
        catch(error){
            console.error(error.message);
        }
    }
    return(
        <div className="container mt-4">
            <h2>Add User</h2>
            <form onSubmit={handleSubmit}>
                <input 
                className="form-control mb-3"
                placeholder="First Name"
                value={firstName}
                onChange={(event)=>setFirstName(event.target.value)}
                required/>
            <input
            className="form-control mb-3"
            placeholder="Last Name"
            Value={lastName}
            onChange={(event)=>setLastName(event.target.value)}
            required/>
            <button type="submit"
            className="btn btn-primary">Submit</button>
            </form>
        {addedUser && (
        <div className="mt-4">
          <h3>Added User</h3>
          <p>First Name: {addedUser.firstName}</p>
          <p>Last Name: {addedUser.lastName}</p>
        </div>
      )}
        </div>
    );
}