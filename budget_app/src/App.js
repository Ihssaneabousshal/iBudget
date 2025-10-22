import './output.css';
import { BrowserRouter, Routes, Route, Link  } from 'react-router-dom';
import Login from './pages/Login';
import SignIn from './pages/SignIn';
import { PrivateRoutes } from './context/PrivateRoute';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
function App() {
  return (
    <div className='flex justify-center h-screen  items-center'>
    <BrowserRouter>
      
      <Routes>
        <Route element={<PrivateRoutes/>}>
            <Route path='/dashboard' element={<Dashboard/>} />
        </Route>
        <Route path="/" element={<Home/>}/>
        <Route path="/register" element={<SignIn />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>,
    </div>
    
  );
}

export default App;
