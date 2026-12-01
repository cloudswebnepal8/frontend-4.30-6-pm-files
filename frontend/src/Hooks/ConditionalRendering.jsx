import React from 'react'

function ConditionalRendering() {

    const unReadMsgs = 5; // Change this to true to simulate a logged-in user
    return (
        <div>
            {
                unReadMsgs > 0 &&(
                    <p>you have <b className='text-red-500'>{unReadMsgs}</b> unread messages</p>
                )
            }

        </div>
    )
}

export default ConditionalRendering



// using logical AND
// syntax
// {
//     condition && <ComponentToRender />
// }


// admin login state if true ,  display "welcome admin" message

//Display if the product is in stock using conditional rendering with logical AND operator.

//stock>0



//Display total unread messages using conditional rendering with logical AND operator.  