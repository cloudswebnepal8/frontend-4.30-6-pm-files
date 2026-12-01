//Hooks are special functions in react that allow components to use react features such as state management,
//run side effects , api calls , rendering components etc.

//Most commonly used Hooks:
// a. useState - state management , to store and update data.

// syntax 
// const [state,setState]=useState(initialstate)

// example : counter app
// count : 0 - initialstate = 0

//setCount(count+1) - function that updates count value by 1

//b. useEffect


import React, { useState } from 'react'

function UseState() {
    const [count, setCount] = useState(0)
    return (
        <div className='flex items-center justify-center min-h-screen flex-col gap-2'>
            <h1>Count : {count}</h1>
            <div className='flex gap-4'>

                <button className='bg-blue-500 text-white px-4 py-1' onClick={() => setCount(count + 1)}>Increase</button>
                <button className='bg-blue-500 text-white px-4 py-1' onClick={() => setCount(count - 1)}>Decrease</button>

                <button className='bg-blue-500 text-white px-4 py-1' onClick={() => setCount(0)}>Reset</button>
            </div>

        </div>
    )
}

export default UseState


//1. create an input field of password with icon feature to show and hide password.use concept of usestate.

//2. create a like button that increases the like count when clicked.Clicking again should remove the like.