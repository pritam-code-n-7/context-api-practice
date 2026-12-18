import type { IButton } from "@/types/button"
import { Button } from "./ui/button"


const CartButton = ({name,type,onClick}:IButton) => {
  return (
    <Button type={type} onClick={onClick} className={"lg:py-2 lg:px-6"}>{name}</Button>
  )
}

export default CartButton