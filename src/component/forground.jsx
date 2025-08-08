// import React, { useEffect, useState } from 'react'
// import { Todoprovider } from '../contax'
// import Todoform from '../../../To-do/src/component/todoform'
// import Todoitem from './Todoitem1'



// function Forground() {
//     const[todos,setTodos]=useState([])

//     const addTodo=(todo)=>{
//         setTodos((prev)=>[{id:Date.now(),...todo},...prev])
//     }
//     const updateTodo=(id,todo)=>{
//         setTodos((prev)=>prev.map((prevTodo)=>prevTodo.id===id?todo:prevTodo))
//     }
//     const deleteTodo=(id)=>{
//         setTodos((prev)=>prev.filter((prevTodo)=>prevTodo.id !== id))
//     }

//     const togleTodo=(id)=>{
//         setTodos((prev)=>prev.map((prevTodo)=>prevTodo.id===id? {...prevTodo, completed: !prevTodo.completed}:prevTodo))
//     }

//     useEffect(()=>{

//        const todos=JSON.parse( localStorage.getItem("todos"))

//        if (todos&& todos.length>0){
//         setTodos(todos)
//        }

//     },[])

//     useEffect(()=>{
//         localStorage.setItem("todos",JSON.stringify(todos))
//     },[todos])





//     return (
//         <Todoprovider value={{todos,updateTodo,addTodo,deleteTodo,togleTodo}}>

//             <div className="fixed top-0 left-0 z-[3] w-full h-full">
//                 <div className='w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white'>
//                 <Todoform/>
//                 </div>
//                 {todos.map((todo)=>(
//                     <div key={todo.id} >
//                         <Todoitem todo={todo}/>
//                         {console.log(todo)}
                        
//                     </div>


//                 ))}   

                  
//             </div>
//         </Todoprovider>
        
//     )
// }

// export default Forground


import React, { useEffect, useRef, useState } from 'react';
import { Todoprovider } from '../contax'; // Make sure context is correct
import Todoform from './Todoform'; // Adjust path if needed
import Todoitem from './Todoitem1'; // You may rename to TodoItem.jsx
import {motion} from 'motion/react'

function Foreground() {
  const [todos, setTodos] = useState([]);

  const ref=useRef(null)

  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]);
  };

  const updateTodo = (id, updatedTodo) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? updatedTodo : todo))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const togleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

    useEffect(()=>{

       const todos=JSON.parse( localStorage.getItem("todos"))

       if (todos && todos.length>0){
        setTodos(todos)
       }

    },[])

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <Todoprovider
      value={{ todos, updateTodo, addTodo, deleteTodo, togleTodo }}
    >
      <div className="fixed top-0 left-0 z-[3] w-full h-full overflow-auto">
        {/* <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white"> */}
          <Todoform />
        {/* </div> */}
        <div 
        ref={ref}
        className="flex gap-5 py-4 flex-wrap">
          {todos.map((todo) => (
            <Todoitem key={todo.id} todo={todo} refrence={ref} />
          ))}
        </div>
         
      </div>
    </Todoprovider>
  );
}

export default Foreground;

