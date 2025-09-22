import './App.css'

function App() {
   //const [t, setSomm] = useState(now.getTime());
   const now = new Date().toLocaleDateString();
   const time = new Date().toLocaleTimeString();
   const p = <h2>Salut les mecs ,C'est un varaible de JSX</h2>
    
  return (
    <>
        
        <h2>temps : {now} {time}</h2>
        <p>{p}</p>
        
    </>
  )
}

export default App
