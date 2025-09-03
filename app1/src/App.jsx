import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Login from './Login'
import Home from './Home'

function App() {

  return (
      <div>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Login></Login>}></Route>
            <Route path='/home/:rol' element={<Home></Home>}></Route>
          </Routes>
        </BrowserRouter>
      </div>
  )
}

export default App
