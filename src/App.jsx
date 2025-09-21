import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
   const [t, setSomm] = useState(0)
  const [x , setAge] = useState(0)
  const [y , sety] = useState(0)

  function somme() {
     setSomm(y + x);
  } 

  return (
    <>
      <div>
        <input name="inputx" type='number'  onChange={(x) => setAge(Number(x.target.value))} defaultValue={0} ></input>
        <input name="inputy" type='number'  onChange={(y) => sety(Number(y.target.value))} defaultValue={0}></input>
        <button onClick={somme} > Somme </button> 
        <h4>la Somme = {t} </h4>
      </div>

    </>
  )
}

export default App
