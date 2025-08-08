import React, { useState } from 'react'
import { useTodo } from '../contax'
import { motion, scale } from "motion/react"

function Todoitem({todo,refrence}) {
    const[isTodoEditable,setIsTodoEditable]=useState(false)
    const [todomsg,setTodomsg]=useState(todo.todo)
    const {deleteTodo,togleTodo,updateTodo}=useTodo()

    const editTodo=()=>{
        updateTodo(todo.id ,{...todo,todo:todomsg})
        setIsTodoEditable(false)
    }

    const toggleComplete =()=>{
        togleTodo(todo.id)
    }

    const buttonVariants = {
  hover: {
    scale: 1.2,
    backgroundColor: "#141313f3", 
    transition: { type: "spring", stiffness: 300 },
  },
  tap: {
    scale: 0.95,
    backgroundColor: "#41c12ef3", 
  },
};

 const buttonVariants1 = {
  hover: {
    scale: 1.05,
    backgroundColor: "#46ecf8ff", 
    transition: { type: "spring", stiffness: 300 },
  },
  tap: {
    scale: 0.95,
    backgroundColor: "#46ecf8ff", 
  },
};



    return (
        <>
        <motion.div 
        drag 
        dragConstraints={refrence}
         whileDrag={{scale:1.1}}
         dragElastic={0.7}
         className={`relative w-50 h-62 rounded-[30px] p-5 ${todo.completed? 'bg-green-400':'bg-zinc-900/90'} overflow-hidden`}>
                  {/* <input
                   type='checkbox'
                   className='cursor-pointer w-5 h-5 '
                   checked={todo.completed}
                   onChange={toggleComplete}
                   /> */}

                   <motion.button
                             whileTap="tap"
                             whileHover="hover"
                             variants={buttonVariants}
                 onClick={()=>{toggleComplete()
                               todo.completed
                 }
                 }
                 title='Delete'
                 className='absolute w-14 h-5 text-white overflow-hidden'>{todo.completed?"UNDO":"DONE"}</motion.button>

                 <motion.button
                             whileTap="tap"
                             whileHover="hover"
                             variants={buttonVariants1}
                 onClick={()=>{
                    if(todo.completed)return
                    if(isTodoEditable){
                        editTodo();
                    }
                    else{
                        setIsTodoEditable((prev)=>!prev)
                    }
                 }}
                 disabled={todo.completed}
                 className='footer absolute bottom-0 bg-sky-200 w-full h-12 left-0'
                 title={isTodoEditable?"Save":"Edit"}> {isTodoEditable?"SAVE":"EDIT"}
                 </motion.button>

                 <motion.button
                             whileTap="tap"
                             whileHover="hover"
                             variants={buttonVariants}
                 onClick={()=>deleteTodo(todo.id)}
                 title='Delete'
                 className='absolute top-5 right-5 w-14 h-5 text-white overflow-hidden'>DELETE</motion.button>

                   <textarea
                   readOnly={!isTodoEditable}
                   className={`absolute top-12 left-4 right-4 bottom-14 resize-none text-sm font-semibold  p-2 rounded overflow-y-auto ${
                               isTodoEditable && 'border border-gray-700' 
                              } ${todo.completed ? 'line-through text-white-500' : 'text-white'}`}
                   value={todomsg}
                   onChange={(e)=>{
                    setTodomsg(e.target.value)
                
                   }}

                   />


        </motion.div>


        </>
    )
}

export default Todoitem


