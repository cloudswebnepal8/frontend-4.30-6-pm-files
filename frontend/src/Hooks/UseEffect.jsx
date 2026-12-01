//useEffect is a hook that allows you to perform side effects in function components.

import { useEffect, useRef, useState } from "react";

//side effects are operations that can affect other components and cannot be done during rendering, such as fetching data, directly updating the DOM, and timers. 


// syntax

// useEffect(() => {
//    side effect code here
// }, [dependencies]);


//useeffect runs whenver the component renders , whenever the state value change or any api calls seen.

//useeffect runs only once when dependancy array is empty.

//useRef is a React hook that allows you to store a value that persists across renders without causing a re-render when the value changes.  


function UseEffect() {
    const [count, setCount] = useState(0);   //count=0   
    const isFirstRender=useRef(true)  

    useEffect(() => {
        if(isFirstRender.current){
            isFirstRender.current=false
            return

        }

        alert("Count value updated : " + count)
        console.log("Count value updated : " + count)

    }, [count]);  //dependency array

    return (
        <div>
            <h1>Count : {count}</h1>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
        </div>
    )
}

export default UseEffect