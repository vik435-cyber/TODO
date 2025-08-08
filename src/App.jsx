import React from "react"
import Baground from "./component/baground"
import Forground from "./component/forground"

function App() {

  return (
    <>
    <Baground/>
    
      <main className="relative z-10">
     <Forground />
      </main>

  
    
    </>
  )
}

export default App
