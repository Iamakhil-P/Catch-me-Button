import { useState } from 'react';
import './App.css';
import Buttons from './components/Buttons/Button.jsx'

function App() {
  const [direc,setDirec]=useState({
    top:'50%',
    left:'50%'
    
  })

  const moveButton=()=>{
    const direcTop=Math.floor(Math.random()*window.innerHeight*90/100) 
    const direcleft=Math.floor(Math.random()*window.innerWidth*90/100)
    const direcright=Math.floor(Math.random()*window.innerWidth)
    const direcbottom=Math.floor(Math.random()*window.innerHeight)

    setDirec({
      top:`${direcTop}px`,
      left:`${direcleft}px`,
      // bottom:`${direcbottom}px`,
      // right:`${direcright}px`
    }) 
    console.log(direc,";;;;;;;;;;;;;")
  
  }
  return (
    <div id='Box'>

    <div id='container'>
      <Buttons position={direc} onMove={moveButton} />
    </div>

    </div>
  );
}

export default App;
