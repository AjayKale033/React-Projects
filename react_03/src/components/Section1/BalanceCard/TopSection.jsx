import {Copy} from 'lucide-react'
const TopSection = () => {
  return (
    <div className="flex justify-between px-3 py-3">
      <div className=" w-[30%] flex justify-between">
        <div>USD</div>
        <div>IDR</div>
        <div>MYR</div>
      </div>
      <div>
        <h3>Account Number</h3>
        <h3 className='flex justify-between items-center'>1234567890 <Copy size={20}/></h3>
      </div>
    </div>
  )
}

export default TopSection