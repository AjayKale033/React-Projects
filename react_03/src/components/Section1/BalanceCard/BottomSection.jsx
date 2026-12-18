import { ArrowUpRight } from "lucide-react"
const BottomSection = () => {
  return (
    <div className="  flex  items-center justify-between">
        <div>
        <button>Transfer Balance</button>
        <button>Request Balance</button>
        </div>
        <div>
          <ArrowUpRight />
        </div>
    </div>
  )
}

export default BottomSection