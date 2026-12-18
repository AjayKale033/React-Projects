import {ArrowUpRight} from 'lucide-react'
const LeftContent = () => {
  return (
    <div className="h-full w-1/4  py-8 px-5 flex flex-col justify-between">
        <div>
        <h1 className=" text-3xl font-bold leading-10">Prospective<br/><span>Customer</span><br/>Segmentation</h1>
        <p className="pt-6 font-thin ">Lorem, ipsum dolor sit amet consectetur adipisicing elit. In, tenetur. A atque autem impedit quos reprehenderit doloribus aperiam soluta cumque?</p>
        </div>
        <div>
          <ArrowUpRight size={50}  />
        </div>
    </div>
  )
}

export default LeftContent