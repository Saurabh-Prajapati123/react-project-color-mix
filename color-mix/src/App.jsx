import { useState } from "react"

function App(){
  const colors=JSON.parse(localStorage.getItem('color'))
  const[r,setR]=useState(colors && colors.r?colors.r:0)
  const[g,setG]=useState(colors && colors.g?colors.g:0)
  const[b,SetB]=useState(colors && colors.b?colors.b:0)
  const save=()=>{
    console.log("Saved");
    localStorage.setItem("color",JSON.stringify({r,g,b}))
    
  }
  return(
    <div>
      <h1>Color mix</h1>
      <div style={{backgroundColor:"rgb("+r+","+g+","+b+")", width:200,height:200}}></div>
      <label htmlFor="">Red</label>
      <input type="range" value={r} onChange={(event)=>setR(event.target.value)} min={0} max={255} />
      <br/>
      <br/>
      <label htmlFor="">Green</label>
      <input type="range" value={g} onChange={(event)=>setG(event.target.value)} min={0} max={255}/>
      <br/>
      <br/>
      <label htmlFor="">Blue</label>
      <input type="range" value={b} onChange={(event)=>SetB(event.target.value)}/>
      <br/>
      <br/>
      <button onClick={save}>Save Color Commbination</button>
    </div>
  )
}
export default App