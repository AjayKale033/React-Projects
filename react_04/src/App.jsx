import {Plus} from 'lucide-react'
import { useState } from 'react'
function App() {
  const [Heading, setHeading] = useState('')
  const [Details, setDetails] = useState('')
  const [Task, setTask] = useState([])
   const submitHandler =(e)=>{
      e.preventDefault()
      const copyTask = [...Task]
      copyTask.push({Heading,Details})
      setTask(copyTask)
  
      setHeading('')
      setDetails('')
   }

   const DeleteNote =(idx)=>{
    const copyTask = [...Task]

    copyTask.splice(idx,1)

    setTask(copyTask)


   }

  return (
    <>
    <div className="h-screen flex flex-col sm:flex-row">

      <div className=" flex items-center justify-center  h-1/2 sm:w-4/10 sm:h-screen rounded-r-">
        <form onSubmit={(e)=>{
          submitHandler(e)
        }
        }
        className=" bg-amber-400 text-black flex flex-col p-5 rounded-2xl gap-5 w-9/10">
            <h1 className='text-2xl font-bold sm:text-4xl'>Add Notes</h1>
            <input type="text" placeholder="Add heading...." 
            value={Heading}
            onChange={(e)=>{
              setHeading(e.target.value)
            }}
            className="border-2 rounded-2xl outline-none px-2 py-2" />
            <textarea type="text" placeholder="Write Your notes" 
            value={Details}
            onChange={(e)=>{
              setDetails(e.target.value)
            }}
            className="border-2 rounded-2xl outline-none px-2 py-2" />
            <button className='flex bg-amber-800 justify-center items-center py-2 rounded-2xl text-2xl font-bold'><Plus size={23}/>ADD</button>
        </form>
      </div>

      <div  className=" bg-amber-200 text-black  h-1/2 sm:w-6/10 sm:h-screen p-8 ">
      <div  className='flex  flex-col sm:flex-row flex-wrap gap-x-3 gap-y-6 overflow-auto h-full'>
        {Task.map(function(elem,idx){
        
       return <div key={idx} className='flex flex-col justify-between card w-1/2 h-9/10 sm:max-w-3/10 sm:max-h-3/10 rounded-2xl bg-cover bg-[url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLF739z4xHNsg_KRIlzZlY01DaomN8-XxIb2_A8251lg&s=10")] px-2 py-4'>
            <div>
            <h2 className='text-xl font-bold '>{elem.Heading}</h2>
            <p className='text-gray-600' >{elem.Details}</p>
            </div>
            <button onClick={() =>{
              DeleteNote(idx) 
            } }className='bg-red-500 w-fit self-center px-3 py-1 rounded-2xl '>Delete</button>
        </div>
      })}
      </div>
      </div>

    </div>
    </>
  )
}

export default App
