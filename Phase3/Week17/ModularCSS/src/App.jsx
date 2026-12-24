import About from "./Components/About/About"
// import Header from "./Components/Header/Header"
import Home from "./Components/Home/Home"
import '../src/index.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element = {<Home/>}/>
        <Route path="/about" element = {<About/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
