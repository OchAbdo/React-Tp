import { useState } from "react";

function CompC(){
    const [count, setCount] = useState(0);
    return(
        <>

        <h2>{count} </h2>
        <button onClick={()=> setCount(count+1)} > Increment</button>
        <button onClick={()=> setCount(count-1)} > décrémente</button>
        </>
    )
}


export default CompC