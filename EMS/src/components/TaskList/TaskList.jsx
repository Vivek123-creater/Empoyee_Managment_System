import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FaieldTask from './FaieldTask'

const TaskList = ({data}) => {
 
  
  return (
    <div id='tasklist' className='h-[50%] overflow-x-auto flex items-center justify-start flex-nowrap gap-5 w-full py-5 mt-16'>
      {data.tasks.map((elem,idx)=>{

        if(elem.active){
            return <AcceptTask key={idx}  data={elem}/>
        }

        if(elem.newTask){
            return <NewTask key={idx} data={elem}/>
        }

        if(elem.completed){
            return <CompleteTask key={idx} data={elem}/>
        }

         if(elem.failedTask){
            return <FaieldTask key={idx} data={elem}/>
        }

      })}

       
    </div>
  )
}

export default TaskList
