import React from 'react'
import TakeTodo from './Components/TakeTodo'
import ShowTodo from './Components/ShowTodo'
import { useState } from 'react'

const App = () => {
      const [data , setData] = useState([]);
  return (

    <>
      <TakeTodo data={data} setData={setData} />
      <ShowTodo data={data} setData={setData} />
    </>
  )
}

export default App