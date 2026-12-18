import { InfoIcon } from "@phosphor-icons/react"
import { Card } from "./ui/card"

const ErrorItem = () => {
  return (
    <div className="flex items-center justify-center w-full min-h-dvh">
      <Card className="p-5">
        <div className="flex items-center justify-center gap-1">
          <InfoIcon color="red" size={26}/>
          <p className="font-semibold text-lg">Data could not fetch from server.</p>
        </div>
      </Card>
    </div>
  )
}

export default ErrorItem