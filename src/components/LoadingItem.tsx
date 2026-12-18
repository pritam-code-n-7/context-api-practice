import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "./ui/skeleton"
import { useLocation } from "react-router"

const LoadingItem = () => {
  const location = useLocation();
  const newLength = location.pathname === '/' ? 30 : 1; 
  return (
    <>
    {Array.from({length:newLength}, (_,index)=>(
      <Card className="lg:w-[400px] lg:h-[300px] md:w-[221px] md:h-[297px] w-[295px] h-[277px]" key={index}>
      <CardHeader>
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
      </CardHeader>
      <CardContent>
        <Skeleton className="aspect-video w-full" />
      </CardContent>
    </Card>
    ))}
    </>
  )
}

export default LoadingItem