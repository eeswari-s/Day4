import React from 'react'

function Arrofobj() {
    const products = [
        {
            id:1,
            name:"laptop",
            price:50000
        },
          {
            id:2,
            name:"phone",
            price:5000
        }
        

    ];
  return (
    <div>
      <h1>Products list</h1>
      {products.map((item)=> (
        <div key={item.id}>
            <p>Name: {item.name}</p>
            <p>price: {item.price}</p>
            </div>
      ))}
    </div>
  )
}

export default Arrofobj
