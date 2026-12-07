import {  useState } from "react";
import { UserContext } from "./Context/UserContext";
import { Profile } from "./components/Profile";
import type{ User } from "./Context/UserContext";
function App() {
const [user, setUser] = useState<User>({
    name: "Emin",
    email: "emin@gmail.com"
});
   

    

  return (
    <UserContext.Provider value={{user,setUser}} >

<Profile/>

    </UserContext.Provider>
    
  )
}

export default App
