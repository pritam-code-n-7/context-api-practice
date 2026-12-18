import { InfoIcon } from "@phosphor-icons/react"
import { Card } from "./ui/card"

const ErrorItem = () => {
  return (
    <div className="flex items-center justify-center w-full min-h-dvh">
      <Card className="p-5 lg:h-[100px] lg:w-[200px]">
        <div className="flex items-center justify-center gap-1">
          <InfoIcon color="red"/>
          <p className="font-semibold text-xl">Data could not fetch from server.</p>
        </div>
      </Card>
    </div>
  )
}

export default ErrorItem