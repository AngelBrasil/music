import logo from './logo.svg';
import './App.css';
import Header from './components/Header/header';
import Song from './components/Song/song';


function App() {
  return (
    <div className="App">
        <Header appName="Biblioteca musical"/>
        <main>
          <Song idSong="1" titleSong="Te lo pido por favor" artistSong="Jaguares" albumSong="El primer instinto"  durationSong="3:27"/>
          <Song idSong="2" titleSong="No se t&uacute;" artistSong="Luis Miguel" albumSong="Romances"  durationSong="3.47"/>
          <Song idSong="3" titleSong="La sinvergüenza" artistSong="Cristian Nodal" albumSong="Forajido"  durationSong="3.31"/>
          <Song idSong="4" titleSong="Clavado en un bar" artistSong="Mana" albumSong="Sueños liquidos"  durationSong="4.22"/>
          <Song idSong="5" titleSong="Perdoname" artistSong="Pepe Aguilar" albumSong="Por una mujer bonita"  durationSong="3.28"/>
        </main>
    </div>
  );
}

export default App;
