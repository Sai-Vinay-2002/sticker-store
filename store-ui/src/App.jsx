import Header from "./Components/header";
import Footer from "./Components/Footer/Footer";
import Home from "./Components/Home";
import { Outlet } from "react-router-dom";
function App() {
  return(
 <>
 <Header/>
 <Outlet/>
  <Footer/>
 </>
  
  );
}
export default App;
