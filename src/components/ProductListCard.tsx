import { use } from "react"
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card"
import type { TProduct } from "@/types/product"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import CartButton from "./CartButton"

const ProductListCard = ({promise}: { promise: Promise<TProduct[] | null> }) => {
    const products = use(promise)
    console.log(products);
    
  return (
    <>
{products && products.map((item:TProduct)=>(
    <Card key={item.id} className="p-5 flex flex-col items-center justify-center gap-3 lg:w-[400px] lg:h-[300px]">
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
            <Button className={"lg:py-2 lg:px-4 bg-stone-500"}>Details</Button>
            <CartButton name="Add To Cart" type="button"/>
        </CardFooter>

    </Card>
))}
    </>
  )
}

export default ProductListCard