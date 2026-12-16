import { useState, type ReactNode } from "react"
import appContext from "./createContext";

const ContextProvider = ({children}:{children:ReactNode}) => {
    const [isTheme, setIsTheme] = useState(false);

    // Function for toggle the theme
    const onToggle = ()=>{
        setIsTheme(!isTheme)
    }
  return (
    <appContext.Provider value={{isTheme, onToggle}}>
        {children}
    </appContext.Provider>
  )
}

export default ContextProvider;