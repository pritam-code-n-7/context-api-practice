import { Button } from "@/components/ui/button"
import appContext from "@/context/createContext"
import { MoonIcon, SunIcon } from "@phosphor-icons/react"
import { useContext } from "react"

const ProductsPage = () => {
    const themeContext = useContext(appContext);
    if(!themeContext){
        throw new Error("Theme is not associated with context.");
    }
    const {theme,onToggle} = themeContext;
  return (
    <div style={theme ? {background:"black"} : undefined}  className='flex items-center justify-center w-full min-h-dvh'>
        <Button onClick={onToggle} className='py-3 px-6'>
            {theme ? <SunIcon /> :  <MoonIcon />}
        </Button>
    </div>
  )
}

export default ProductsPage;