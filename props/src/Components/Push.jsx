import React from 'react'

function Push() {
    let numbers= [1,2,3,4,5];

    function addItem(){
        numbers.push(6);
        console.log(numbers);
        alert(numbers.join(","));
    }
  return (
    <div>
      <h1>Push</h1>
      <button onClick={addItem}>Add numbers</button>
    </div>
  )
}

export default Push
