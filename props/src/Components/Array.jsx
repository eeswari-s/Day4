import React from 'react'

function Array() {

    const fruits = ["apple","banana"];

  return (
    <div>
      <h1>Array</h1>
      {fruits.map((fruit,index)=>(
        <h3 key={index}>{fruit}</h3>
      ))}
    </div>
  )
}

export default Array
