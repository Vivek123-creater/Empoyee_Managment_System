import React from 'react'

const TaskListNumber = ({data}) => {
  return (
    <div className='flex mt-10 justify-between gap-5 screen '>
        <div className=' riunded-xl px-10 py-6  px-9 w-[45%] bg-red-400'>
            <h2 className='text-3xl font-semibold'>{data.tasks.newTask}</h2>
            <h3 className='text-xl font-medium'>New Task</h3>
        </div>

         <div className=' riunded-xl px-10 py-6  px-9 w-[45%] bg-blue-400'>
            <h2 className='text-3xl font-semibold'>{data.taskNumber.active}</h2>
            <h3 className='text-xl font-medium'>Accept Task</h3>
        </div>
         <div className=' riunded-xl px-10 py-6  px-9 w-[45%] bg-green-400'>
            <h2 className='text-3xl font-semibold'>{data.taskNumber.completed}</h2>
            <h3 className='text-xl font-medium'>completed Task</h3>
        </div>

         <div className=' riunded-xl px-10 py-6  px-9 w-[45%] bg-yellow-400'>
            <h2 className='text-3xl font-semibold'>{data.tasks.failed}</h2>
            <h3 className='text-xl font-medium'>faield Task</h3>
        </div>

      
    </div>
  )
}

export default TaskListNumber
