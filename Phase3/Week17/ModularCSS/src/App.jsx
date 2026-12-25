import About from "./Components/About/About"
import Header from "./Components/Header/Header"
import Home from "./Components/Home/Home"
import '../src/index.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./Components/Footer/Footer";

function App() {

  return (
    <BrowserRouter>
    <Header/>
    <br />
    <br />
    <br />
      <Routes>
        <Route path="/" element = {<Home/>}/>
        <Route path="/about" element = {<About/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
