import {  useContext } from "react";
import { UserContext } from "../Context/UserContext";

export const UserInfo = () => {
    const data=useContext(UserContext);
    if (!data) return null;

const { user, setUser } = data;
const handleClick=()=>{
 setUser(prev=>({
    ...prev,
    name:"Anar"
 }))
}
    return (
        <div>
            <h2>{user.name}</h2>
          <h2>{user.email}</h2>
       <button onClick={handleClick}>Click</button>

        </div>
    )
}
