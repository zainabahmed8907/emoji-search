import { useEffect, useState } from "react"
import './index.css'

const ThemePicker = () => {
    const [theme, setTheme] = useState("dark");

    useEffect(()=>{
        if(theme=="dark"){
            document.body.classList.remove("light-theme")
            document.body.classList.add("dark-theme")
        }
        else{
            document.body.classList.remove("dark-theme")
            document.body.classList.add("light-theme")
        }
    })
    return (
        <div className="theme-picker">
            <button onClick={()=>setTheme("light")}>💡 Light Theme</button>
            <button onClick={()=>setTheme("dark")}>🌙 Dark Theme</button>
        </div>
    )
}

export default ThemePicker
