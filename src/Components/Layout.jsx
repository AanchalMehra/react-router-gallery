import Footer from './Footer'
import Header from './Header'
import { Outlet } from 'react-router-dom'
export default function Layout(){
 return(
    <>
 <div className="flex flex-col min-h-screen w-full max-w-full overflow-x-hidden"> 
      <Header/>
      <main className="flex-1 w-full max-w-full"> 
          <Outlet/>
      </main>
      <Footer/>
    </div>
    </>
 )
}