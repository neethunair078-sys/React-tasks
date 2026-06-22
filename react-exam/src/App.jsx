import './App.css'
import Counter from './pages/Counter'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Students from './pages/Students'
import Theme from './pages/Theme'
import Attendance from './pages/Attendance'
import Users from './pages/Users'
import StudentCrud from './pages/StudentCrud'
import Login from './pages/Login'
import ColorChange from './pages/ColorChange'
import About from './pages/About'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'
import FetchApi from './pages/FetchApi'
import AxiosApi from './pages/AxiosApi'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Counter />} />
          <Route path='/students' element={<Students />} />
          <Route path='/theme' element={<Theme />} />
          <Route path='/attendance' element={<Attendance />} />
          <Route path='/users' element={<Users />} />
          <Route path='/student-crud' element={<StudentCrud />} />
          <Route path='/login' element={<Login />} />
          <Route path='/color-change' element={<ColorChange />} />
          <Route path='/home' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/fetchApi' element={<FetchApi />} />
          <Route path='/axiosApi' element={<AxiosApi />} />

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
