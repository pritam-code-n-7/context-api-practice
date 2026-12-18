import { use } from "react"
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card"
import type { TProduct } from "@/types/product"
import { Badge } from "./ui/badge"
import CartButton from "./CartButton"
import { Link } from "react-router"

const ProductListCard = ({promise}: { promise: Promise<TProduct[] | null> }) => {
    const products = use(promise)
    console.log(products);
    
  return (
    <>
{products && products.map((item:TProduct)=>(
    <Card key={item.id} className="p-5 flex flex-col items-center justify-center gap-3 lg:w-[400px] lg:h-[300px] md:w-[221px] md:h-[297px] w-[295px] h-[277px]">
        <img src={item.images[0]} alt={item.title} className="h-16 w-20"/>
        <CardHeader className="flex flex-col items-center w-full">
            <CardAction>
                <Badge variant={"destructive"} className="text-xs">{item.category}</Badge>
            </CardAction>
            <CardTitle className="flex items-center justify-between w-full">
                <p className="font-semibold text-md">{item.title}</p>
                <p className="font-bold">${Math.round(item.price)}</p>
            </CardTitle>
        </CardHeader>
        <CardContent>
            <p className="line-clamp-3 text-xs text-gray-600">{item.description}</p>
        </CardContent>
        <CardFooter className="w-full flex items-center justify-between">
            <Link to={`/products/${item.id}`} className={"lg:py-2 py-1 lg:px-4 px-3 bg-stone-500 hover:bg-stone-400"}>Details</Link>
            <CartButton name="Add To Cart" type="button"/>
        </CardFooter>

    </Card>
))}
    </>
  )
}

export default ProductListCard