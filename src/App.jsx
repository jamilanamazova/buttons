import React, { useState } from 'react'
import "./main.css"
const App = () => {
  // let count=10;
  //hem 10 nu cixaracaq hemde deyisdiyi deyeri,deyisdirmek ucun funksiya yaratmaliyam,funksiya deyismelidi
  //immutibale
  //set deyisdir demekdi
  // const [state, setState] = useState(10);
  // console.log(state)
  // function increase(){
  //   setState(state+1)
  // }
  const[search,setSearch]=useState("")
  console.log(search)
  const[activeState,setActiveState]=useState("")
  const[hoverState,setHoverState]=useState("")
  const[dblState,setDblState]=useState("")
  const getBtnHover=()=>setHoverState(hoverState? "":"hover-btn")
  const getDbl=()=>setDblState(dblState ? "":"dbl-btn")
  return (
    <div>
      <input type="text" onChange={(e)=>setSearch(e.target.value)}/>
      <button onClick={()=>setActiveState(activeState ? "" : "active-btn")} className={activeState}>Click</button>
      <button onMouseMove={getBtnHover} className={hoverState}>Hover</button>
      <button onDoubleClick={getDbl} className={dblState}>DblClick</button>
    </div>
  )
}

export default App