import React from 'react'
import Child from './Components/Child';
import Obj from './Components/Obj';
import Array from './Components/Array';
import Arrofobj from './Components/Arrofobj';
import Function from './Components/Function';
import Push from './Components/Push';
import Pop from './Components/Pop';



function App() {
  const a=10;

  const  user={
 name:"harish",
 age:23
 };

  return (
    <div>
      <h1>{a}</h1>
      <h1>{user.name}</h1>
      <Child a={a}/>
      <Obj user={user}/>
      <Array/>
      <Arrofobj/>
      <Function/>
      <Push/>
      <Pop/>
    </div>
  )
}

export default App
