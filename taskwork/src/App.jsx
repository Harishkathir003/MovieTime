import React, { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
// import './App.css'
// import Nav from './nav'
// import Product from './product'
import Component1 from './Class_component/Component1'
import Expression from './expression/Expression'
import DataProps from './props/DataProps'
import Component2 from './state/State'
// import Lifecycle from './lifecycle/Lifecycle'
import Hooks from './Hooks/setState'
import Table from './Hooks/setState'


// import React from "react";
import Lifecycle2 from './lifecycle/Lifecycle2'
import DataDisplayEffect, { FetchDataDisplay } from './Hooks/UseEffect'
import UserList from './Pages/UserList'
import Bootstrap from './Bootstrap/Bootstarp'
import { BrowserRouter, Routes, Route} from 'react-router-dom';

// class App extends React.Component{

//     state = {
//       show : true
//     };

//     removeComponent = ()=>{
//       this.setState({
//         show : false
//       })
//     };

//     showComponent = ()=>{
//       this.setState({
//         show : true
//       });
//     };


// render(){
//   return(
//     <div>
//       {this.state.show && 
//         <Lifecycle2 remove={this.removeComponent} />
//       }

//       {!this.state.show && 
//         <button onClick={this.showComponent}>Show Conponent</button>
//       }
//     </div>
//   )}




function App() {


  return (
    <>
      <BrowserRouter>
  <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/Accordian" element={<Bootstrap/>}/>
          
  </Routes>
  </BrowserRouter>
     {/* <Nav />
     <Product /> */}
     {/* <Component1 /> */}
     {/* <Expression /> */}
     {/* <DataProps value = {[1,2,3,4,5]}/> */}
     {/* {<Component2 />} */}
     {/* <Lifecycle /> */}
     {/* <Hooks /> */}
     {/*<Table />*/}
     {/* <DataDisplayEffect />
     <FetchDataDisplay /> */}
     {/* < UserList /> */}
     {/* <Bootstrap /> */}
    </>
  )
}

export default App
