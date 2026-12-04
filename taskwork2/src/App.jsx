import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
// import './App.css'
import Navbar from './Layout/Navbar/Navbar'
import Product from './Components/Product/product'
import Props from './props/DataProps'
import Tomato from './assets/tomato.jpg'
import Apple from './assets/apple.jpg'
import Carrot from './assets/carrot.jpg'
import Hexcolor from './state_task/Statetask'
// import App from './Lifecycle/Lifecycle'
import Lifecycle from './Lifecycle/Lifecycle'
import Hook, { CounterState, DataDisplay } from './hook'



function App() {
  // const [count, setCount] = useState(0)

  const product = [{
        id : 1,
        name : "Tomato",
        price : 40,
        category : "Vegetables",
        rating : 4.5,
        image : Tomato
      },
     {
        id : 2,
        name : "Apple",
        price : 120,
        category : "Fruits",
        rating : 4.2,
        image : Apple
    },
    {
        id: 3,
        name: "Carrot",
        price: 60,
        category: "Vegetables",
        rating: 4.7,
        image: Carrot
    }] 

  return (
    <>
      {/* <Navbar/> */}
      {/* <Product/> */}
      {/* <Props products = {product} /> */}
      {/* {<Hexcolor />} */}
      {/* <Lifecycle /> */}
      <Hook />
      <CounterState />
      <DataDisplay />
    </>
  )
}

export default App
