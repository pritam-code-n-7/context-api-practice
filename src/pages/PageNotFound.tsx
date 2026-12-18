import { Card } from "@/components/ui/card"
import { Link } from "react-router"

const PageNotFound = () => {
  return (
    <div className="flex items-center justify-center w-full min-h-dvh bg-accent">
      <Card className="flex flex-col items-center justify-center gap-3 lg:w-[300px] lg:h-[200px]">
          <p className="font-extrabold text-2xl">404</p>
          <p>Page Not Found</p>
          <Link to={'/'} className="font-extralight text-sm hover:underline text-gray-500">Back to Home!</Link>
      </Card>
    </div>
  )
}

export default PageNotFound