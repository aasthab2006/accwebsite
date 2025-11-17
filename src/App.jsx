import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import Footer from "./Components/Footer/Footer";
import Gallery from "./Components/Gallery/Gallery";
import Header from "./Components/Header/Header";
import Home from "./Components/Home/Home";
import Vgallery from "./Components/Vgallery/Vgallery";
import CommonHeading from "./Components/CommonHeading/CommonHeading";




function App() {
  return (
    <div>
      <Header/>
      
      <Routes>
      

     <Route path="/" element={<Home/>}/>
     <Route path="about" element={<About/>}/>
     <Route path="gallery" element={<Gallery/>}/>
     <Route path="vgallery" element={<Vgallery/>}/>
     <Route path="contact" element={<Contact/>}/>
     <Route path="contact" element={<CommonHeading/>}/>
     
      </Routes>
      
     <Footer/>
    </div>
  );
}

export default App;
