import { use } from "react"
import CartButton from "./CartButton"
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "@/components/ui/badge"
import type { TProduct } from "@/types/product"

const ProductDetailsCard = ({promise}:{promise:Promise<TProduct | null>}) => {
    const productItem = use(promise)
  return (
    <>
    <Card key={productItem?.id} className="p-5 flex flex-col items-center justify-center gap-3 lg:w-[400px] lg:h-[300px] md:w-[221px] md:h-[297px] w-[295px] h-[277px]">
        <img src={productItem?.images[0]} alt={productItem?.title} className="h-16 w-20"/>
        <CardHeader className="flex flex-col items-center w-full">
            <CardAction>
                <Badge variant={"destructive"} className="text-xs">{productItem?.category}</Badge>
            </CardAction>
            <CardTitle className="flex items-center justify-between w-full">
                <p className="font-semibold text-md">{productItem?.title}</p>
                <p className="font-bold">${Math.round(productItem?.price ?? 0)}</p>
            </CardTitle>
        </CardHeader>
        <CardContent>
            <p className="line-clamp-3 text-xs text-gray-600">{productItem?.description}</p>
        </CardContent>
        <CardFooter className="w-full flex items-center justify-center">
            <CartButton name="Add To Cart" type="button"/>
        </CardFooter>
    </Card>
    </>
  )
}

export default ProductDetailsCard