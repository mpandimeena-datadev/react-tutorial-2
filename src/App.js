import logo from './logo.svg';
import './App.css';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <div className="App">
        <BrowserRouter>
          	<ul>
            	<li><Link to='/'>Home</Link></li>
            	<li><Link to='/about'>About</Link></li>
            	<li><Link to='/contact-us'>Contact</Link></li>
          	</ul>
            <Routes>
                <Route path='/' element={<Home/>} />
                <Route path='/about' element={<About/>} />
                <Route path='/contact-us' element={<Contact/>} />
            </Routes>
        </BrowserRouter>
    </div>
  );
}

export default App;
