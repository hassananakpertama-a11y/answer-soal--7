import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Profile from './Pages/Profile';
import Contact from './Pages/Contact';
import Service from './Pages/Service';
import navbar from './Commponent/Navbar';
import About from './Pages/About';
import Login from './Pages/Login';




function App() {
  return(
    <div>
      <BrowserRouter>
      <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path='/Navbar' element={<navbar />} />
        </Routes>
      </BrowserRouter>
    
      
      
    
    </div>
  
    
  );
}


  

export default App;
