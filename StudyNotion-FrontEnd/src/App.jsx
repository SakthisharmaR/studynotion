
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AuthCard from './component/AuthCard';
import Signup from './component/Signup';
import './App.css';


function App() {
  return (
    <BrowserRouter>
      <Routes>
  <Route path="/" element={<Signup />} />
  <Route path="/signup" element={<Signup />} />
  <Route path="/signin" element={<AuthCard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
