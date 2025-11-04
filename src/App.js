import './App.css';
//npm install react-router-dom
import ProjetosHOME from './components/ProjetosHome.js';
import {BrowserRoute, Routes, Route } from 'react-router-dom';

const imgLogo = require ('./gachiakuta.png');
const imgIntagram = require ('./instagram.png');
const imgGitHub = require ('./github.png.');
const imgFacebook = require ('./facebook.');
const imgLinkedin = require ('./linkedin.');
1
function App() {
  return (
    <>
    <header className='topo'>
      <figure>
        <img src ={imgLogo}/>
      </figure>
      <nav>
      <ul>      
          <li><a href='#home'>Home</a></li>
          <li><a href='#projetos'>Projetos</a></li>
          <li><a href='#servicos'>Serviços</a></li>
          <li><a href='#contato'>Contato</a></li>
      </ul>
      </nav>

    </header>
  <Routes>
    <Route path='/' element={<Home/>} />
    <Route path='/projetos' element={<Projetos />} />
    <Route path='/servicos' element={<Servicos />} />
    <Route path='/contato' element={<Contato />} />
    {/*<Route path="/xxxxxx/:id" element={} />*/}
  </Routes>

    </>
  );
}

export default App;
