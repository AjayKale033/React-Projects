
import Profile from "./Profile"
import Navigation from "./Navigation"
import SearchBox from "./SearchBox"
const TheHeader = () => {
  return (
    <header className="bg-amber-100 rounded-full flex items-center justify-between px-3">
            <Profile/>
            <Navigation/>
            <SearchBox/>
    </header>
  )
}

export default TheHeader