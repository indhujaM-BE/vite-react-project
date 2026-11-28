import {useEffect,useState}from"react";
export default  function Fatchget(){
    const[users,setUsers]=useState([]);
    const[loading,setLoading]=useState(true);
    useEffect(()=>{
        const fetchData=async()=>{
            try{
                const response=await fetch("https://dummyjson.com/users");
                const json=await response.json();
                setUsers(json.users);
            }
            catch(error){
                console.log(error);
            }
            finally{
                setLoading(false);
            }
        };
        fetchData();
    },[]);
    if(loading){
        return<p>Loading..</p>;
    }
    return(
        <div className="container mt-4">
            <h2>Student List</h2>
            {
                users.map(user=>(
                    <p key={user.id}>{user.firstName}</p>
                ))
            }
        </div>
    );
}
