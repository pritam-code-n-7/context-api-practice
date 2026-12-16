import { MoonIcon, SunIcon } from '@phosphor-icons/react'
import { Button } from './ui/button'
import { useContext } from 'react'
import appContext from '@/context/createContext'

const NavBar = () => {
    const themeContext = useContext(appContext);
    if(!themeContext){
        throw new Error("Theme is not associated with context.")
    }
    const {isTheme, onToggle} = themeContext;
  return (
    <div className='flex flex-row items-center justify-between bg-violet-500 py-7 px-5 shadow rounded-sm'>
        <h1 className='text-2xl font-bold text-amber-500 font-mono'>Context Api</h1>
        <Button onClick={onToggle} className={"py-2 px-4"}>
            {isTheme ? <SunIcon /> : <MoonIcon/>}
        </Button>
    </div>
  )
}

export default NavBar