import { useState } from 'react'
import './App.css'
import CompH from './CompH'
import CompC from './CompC'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <CompH msg = "bienvenue"></CompH>
      <CompC></CompC> 

    </>
  )
}

export default App
