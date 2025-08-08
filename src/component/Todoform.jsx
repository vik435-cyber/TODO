import React, { useState } from 'react'
import { useTodo } from '../contax/Todocontext';
import {motion} from 'motion/react'




function Todoform() {
    const [todo,setTodo]=useState("");
    
    const {addTodo}=useTodo()
    
    const add=(e)=>{
      e.preventDefault()
    
      if(!todo) return
      addTodo({todo,completed:false})
      setTodo("")
    }

    const buttonVariants = {
  hover: {
    scale: 1.05,
    backgroundColor: "#16a34a", // darker green
    transition: { type: "spring", stiffness: 300 },
  },
  tap: {
    scale: 0.95,
    backgroundColor: "#15803d", // even darker on tap
  },
};
    return (
        <div>
         <form onSubmit={add}  className=" flex w-full max-w-2xl mx-auto shadow-md px-4 py-3 text-white">
              <input
              type="text"
              placeholder="Create Todo..."
              className="w-full border border-black/10  px-3 outline-none duration-150 bg-white/20 py-1.5"
              value={todo}
              onChange={(e)=>{
                setTodo(e.target.value)
              }}
              
             />
          <motion.button
            whileTap="tap"
            whileHover="hover"
            variants={buttonVariants}
            
          type="submit" className=" px-3 py-1 bg-green-500 text-white shrink-0">
              Add
          </motion.button>
      </form>
        </div>


 

        
    )
}

export default Todoform
