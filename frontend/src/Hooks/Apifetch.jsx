import React, { useEffect, useState } from 'react'
function Apifetch() {
  const [users, setUsers] = useState([]) // users=[]
  const [loading, setLoading] = useState(true) // loading=true 

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data)  //  users=data
        setLoading(false)  // loading=false

      })

      .catch((error) => {
        console.log("Error fetching datas ..", error)
        setLoading(false)  // loading=false

      })

  }, [])

  if (loading) {
    return <h1>Loading...</h1>
  }

  return (
    <div className=''>
      <h1>Fetched Users : </h1>

      <div className='bg-gray-300 p-4 grid grid-cols-3 gap-4'>

        {
          users.map((user) => (

            <div key={user.id} className='bg-white border border-gray-300 m-4 p-4'> 
              <h2>Name : {user.name}</h2>
              <p>Email : {user.email}</p>
              <p>City : {user.address.city}</p>
              <p>Company Name : {user.company.name}</p>
            </div>

          ))
        }
      </div>

    </div>
  )
}

export default Apifetch