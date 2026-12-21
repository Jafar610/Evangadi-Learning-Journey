import Footer from "./Components/Footer/Footer"
import Header from "./Components/Header/Header"
import Iphone11 from "./Components/Iphone11/Iphone11"
import Iphone11Pro from "./Components/iphone11Pro/Iphone11Pro"
import MacBookPro from "./Components/macbookPro/MacBookPro"
import './css/styles.css'
function App() {
  

  return (
    <div className="outer-wrapper">
      <Header/>
      <MacBookPro/>
      <Iphone11Pro/>
      <Iphone11/>
      <Footer/>
      
    </div>
  )
}

export default App
