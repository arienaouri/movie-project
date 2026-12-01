import { Outlet } from "react-router-dom"
import { Navbar } from "./Navbar"

export function Layot(){
 return(
    <>
     
      <header>
        <Navbar/>
        
    </header>
    <main>
        <Outlet></Outlet>
    </main>
    <footer>
        
    </footer>
    </>

  
 )
}