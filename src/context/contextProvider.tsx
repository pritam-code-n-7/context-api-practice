import { useState, type ReactNode } from "react"
import appContext from "./createContext";

const ContextProvider = ({children}:{children:ReactNode}) => {
    const [theme, setTheme] = useState(false);

    // Function for toggle the theme
    const onToggle = ()=>{
        setTheme(!theme)
    }
  return (
    <appContext.Provider value={{theme, onToggle}}>
        {children}
    </appContext.Provider>
  )
}

export default ContextProvider;