import React, { useState } from 'react'

const App = () => {

  const [user, setUser] = useState({
    username: '',
    password: ''
  })

  const changehandler = (e) => {

    setUser({

      ...user,

      [e.target.name]: e.target.value

    })

  }

  const registerhandler = (e) => {

    e.preventDefault()

    const oldUsers =
      JSON.parse(localStorage.getItem("users")) || []

    oldUsers.push(user)

    localStorage.setItem(
      "users",
      JSON.stringify(oldUsers)
    )

    alert("Data Saved")

  }

  const filterhandler = () => {

    const users =
      JSON.parse(localStorage.getItem("users")) || []

    const data = users.filter(

      (item) =>

        item.username === user.username

    )

    console.log(data)

  }

  return (

    <div>

      <h1>
        LOGIN FORM
      </h1>

      <form onSubmit={registerhandler}>

        <input

          type="text"

          placeholder='ENTER USERNAME'

          name='username'

          value={user.username}

          onChange={changehandler}

        />

        <br /><br />

        <input

          type="password"

          placeholder='ENTER PASSWORD'

          name='password'

          value={user.password}

          onChange={changehandler}

        />

        <br /><br />

        <button type='submit'>

          Register

        </button>

      </form>

      <br />

      <button onClick={filterhandler}>

        Filter User

      </button>

    </div>

  )
}

export default App