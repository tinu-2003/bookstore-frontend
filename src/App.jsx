
import { Route, Routes } from 'react-router-dom';
import './App.css'
import { Button } from "flowbite-react";
import Home from './users/pages/Home';
import PNF from './pages/PNF';
import Auth from './pages/Auth';
import Viewbook from './users/pages/Viewbook';
import Contact from './users/pages/Contact';
import Careers from './users/pages/Careers';
import AllBooks from './users/pages/AllBooks';
import Profile from './users/pages/Profile';
import AdminHome from './admin/pages/AdminHome';
import AdminBooks from './admin/pages/AdminBooks';
import AdminCareers from './admin/pages/AdminCareers';
import AdminSettings from './admin/pages/AdminSettings';
import Paymentsuccess from './users/pages/Paymentsuccess';
import Paymenterror from './users/pages/Paymenterror';
function App() {

  return (
    <>
     
<Routes>
          <Route path='/' element={<Home/>} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />
        <Route path='/all-Books' element={<AllBooks />} />
        <Route path='/view-books/:id' element={<Viewbook />} />
        <Route path='/careers' element={<Careers />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/profile' element={<Profile />} />

{/* Admin paths */}
        <Route path='/admin-home' element={ <AdminHome />} />
        <Route path='/admin-books' element={<AdminBooks />} />
        <Route path='/admin-careers' element={<AdminCareers />} />
        <Route path='/admin-settings' element={<AdminSettings />} />
        <Route path='/payment-success' element={<Paymentsuccess />} />
        <Route path='/payment-error' element={<Paymenterror />} />
        
{/* page not found path */}
          
          <Route path='*' element={<PNF/>} />

</Routes>


    
    </>
  )
}

export default App
