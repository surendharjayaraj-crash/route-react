import './App.css'
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './componants/Home'
import View from './componants/View'
import Help from './componants/Help'
import DataInsert from './componants/DataInsert'
import ContactUs from './componants/ContactUs'
import NavBar from './componants/NavBar'

const App = () => {
  return (
      <div>
        <NavBar></NavBar>
      <Routes>
        <Route  path='/' element={<Home></Home>}> Home </Route>
        <Route path='/View' element={<View></View>}> View </Route>
        <Route path='/Help' element={<Help></Help>}> Help </Route>
        <Route path='/DataInsert' element={<DataInsert></DataInsert>}> Data Insert</Route>
        <Route path='/ContactUs' element={<ContactUs></ContactUs>}> Contact Us</Route>
      </Routes>
    </div>
  )
}

export default App

// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
