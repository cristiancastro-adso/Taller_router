import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Login from './Login'
import Home from './Home'
import Error from './Error'

function App() {

  return (
      <div>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Login></Login>}></Route>
            <Route path='/home' element={<Home></Home>}></Route>
            <Route path='*' element={<Error></Error>} />
          </Routes>
        </BrowserRouter>
      </div>
  )
}

export default App

