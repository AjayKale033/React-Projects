import {ArrowRight} from 'lucide-react'
const Card = (props) => {
    console.log(props.key)
  return (
    <div className="h-full w-1/3 rounded-3xl overflow-hidden relative">
         <img src={props.img} className="h-full w-full object-cover" alt="" />
         <div className=" absolute top-0 left-0 h-full w-full px-4 py-3 flex flex-col justify-between" >
          <h1 className="bg-white h-7 w-7 flex items-center justify-center rounded-full">{props.index}</h1>
          <div className='mb-5'>
             <p className='font-bold text-white'>{props.para}</p>
             <div className='flex justify-between gap-1 mt-5'>
                <button style={{backgroundColor:props.btnColor}} className=' h-full w-3/4 py-2 rounded-full font-bold tracking-widest'>{props.buttontext}</button>
                <button  style={{backgroundColor:props.btnColor}} className=' rounded-full'><ArrowRight size={32} /></button>
             </div>
          </div>
         </div>
       </div>
  )
}

export default Card