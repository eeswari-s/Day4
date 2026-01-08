import React from 'react'

function Function() {
    const products = [
        { id:1, name:"laptop",price:5000},
          {id:2,name:"phone",price:5000},
        {id:3,name:"dress",price:2000}
    ];
    
    function show(productName)
    {
        alert(productName);
    }

  return (
    <div>
      <h1>products </h1>

      {products.map((item)=>(
        <div key={item.id}>
            <p>{item.name}</p>
            <p>{item.price}</p>
            <button onClick={()=>show(item.name)}>show me</button>
            </div>
                  ))

      }
    </div>
  )
}

export default Function
