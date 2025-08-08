import { useState, useEffect } from 'react'
import './App.css'
import Button from './Button'
import UserCard from './UserCard'
import AddFruit from './AddFruit'
import fruits_data from './fruits'


const App = () => {
  

  const [fruits, setFruits] = useState(fruits_data)

  useEffect(() => {
    if(localStorage.getItem('fruits')) {
      setFruits(JSON.parse(localStorage.getItem('fruits')))
    }
    else{
      localStorage.setItem('fruits',JSON.stringify(fruits))
    }
  }, [])

  return(
    <div className="container">
      {/* <h2>Title</h2>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias magni consequuntur aspernatur, laborum officia quisquam obcaecati tempora reprehenderit exercitationem quod illo iste? Culpa iste assumenda amet et cupiditate, voluptatum nobis!</p>
      <div className="btnContainer">
        <Button title="Login" background="red"/>

        <Button title="Signup" background="green"/>

      </div> */}
      <AddFruit fruits={fruits} setFruits={setFruits}/>
      <div className="cardsContainer">
        {
          fruits.map((fruit,idx) => (
            <UserCard img={fruit.img} title={fruit.title} para={fruit.para} key={idx} id={idx} fruits={fruits} setFruits={setFruits}/>
          ))
        }
      </div>
    </div>
  )
}

export default App;




















// import {useState, useEffect} from 'react'
// import './App.css'


// const App = () => {

//   const [count, setCount] = useState(0)

//   useEffect(() => {
//     if(localStorage.getItem('count') !== null){
//       setCount(localStorage.getItem('count'))
//     }
//   }, [])

//   function handleInc() {
//     localStorage.setItem('count', Number(count)+1)
//     setCount(Number(count)+1)
//   }

//   function handleDsc() {
//     localStorage.setItem('count', Number(count)-1)
//     setCount(Number(count)-1)
//   }

//   return(
//     <div className="container">
//       <div className="counter-container">
//         <button onClick={handleDsc}>-</button>
//         <h3>{count}</h3>
//         <button onClick={handleInc}>+</button>
//       </div>
//     </div>
//   )
// }


// export default App














