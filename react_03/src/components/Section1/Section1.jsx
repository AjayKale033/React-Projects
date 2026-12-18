import BalanceCard from "./BalanceCard/BalanceCard"
import RewardCard from "./RewardCard/RewardCard"

const Section1 = () => {
  return (
    <section className="bg-amber-200 rounded-2xl flex items-center justify-between gap-3  ">
           <BalanceCard/>
           <RewardCard/>
    </section>
  )
}

export default Section1