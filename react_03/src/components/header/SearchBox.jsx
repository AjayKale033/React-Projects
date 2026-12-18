import { Search } from "lucide-react"
import { BellDot } from "lucide-react"
const SearchBox = () => {
  return (
    <div className="flex gap-5 mr-1.5">
        <Search size={18} />
        <BellDot size={18} />
    </div>
  )
}

export default SearchBox