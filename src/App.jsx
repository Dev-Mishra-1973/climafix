import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Submit from './components/Summit';
import Videos from './components/Videos';

function App() {
  return (
    <>
      <Navbar />
      <div className="pt-16 md:pt-20">
        <Home />
        <Submit />
        <About />
        <Videos />
      </div>
    </>
  );
}

export default App;
