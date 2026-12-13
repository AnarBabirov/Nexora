import { Bell,Sun,Moon } from "lucide-react"
import ThemeContext from "../context/ThemeContext";
import { useContext } from "react";


export const Header = () => {
  const { theme, setTheme } = useContext(ThemeContext);
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
   
  }
  
  return (
    <header className="header">
    
      <div className="header-left"><h1>Dashboard</h1></div>
      <div className="header-center"><input type="text" placeholder="Search project or task" /></div>

      <div className="header-right">
        <button onClick={toggleTheme}>{theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}</button>
        <button><Bell size={20} /></button>
      </div>

    </header>
  )
}
