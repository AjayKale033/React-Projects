import BottomSection from "./BottomSection"
import CenterSection from "./CenterSection"
import TopSection from "./TopSection"

const BalanceCard = () => {
  return (
           <div className=" bg-amber-600 h-full w-[55%] grid grid-rows-[1fr_1fr_1fr]  px-1 py-1 rounded-2xl">
             <TopSection/>
             <CenterSection/>
             <BottomSection/>
           </div>
  )
}

export default BalanceCard