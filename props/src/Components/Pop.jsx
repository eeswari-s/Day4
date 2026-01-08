import React from 'react'

function Pop() {
    let fruits = ["Apple","banana","mango"];

    function remove(){
        fruits.pop();
        alert(fruits.join(","));
    }
  return (
    <div>
      <h1>Pop</h1>
      <button onClick={remove}>remove</button>
    </div>
  )
}

export default Pop
