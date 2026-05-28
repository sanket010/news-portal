import { Routes,Route } from 'react-router-dom'
import './App.css'
import Sidebar from './components/Password/Sidebar/Sidebar'
import SearchNavbar from './components/Password/Sidebar/SearchNavbar'
import Setting from './Pages/Setting'

import ManageHeadline from './Pages/ManageHeadline'
import ManageArticle from './Pages/ManageArticle'
import Footer from './components/Footer'

import { useState } from 'react'

import PostNewArticle from './Pages/PostNewArticle'
import PostVideo from './Pages/PostVideo'



function App() {
  const[showNav ,setShowNav] = useState(false);
  const navHandler=()=>{
    setShowNav(!showNav)
  }

  return (
    <section className='flex min-h-screen'>
      <div className='lg:w-[17%] lg:flex-shrink-0'>
        <Sidebar view={showNav} viewNav={navHandler}/>
      </div>
      <div className='w-full lg:w-[83%]'>
        <SearchNavbar viewNav={navHandler} view={showNav}/>
        <main className='pt-16'>
          <Routes>
            <Route path='/' element={<ManageHeadline/>}/>
            <Route path='/Manage-New-Headline'element={<ManageHeadline/>}/>
            <Route path='/Manage-New-Article' element={<ManageArticle/>}/>
            <Route path='/setting' element={<Setting/>}/>
          
            <Route path='/Post-New-Article' element={<PostNewArticle/>}/>
            <Route path='/Post-Video' element={<PostVideo/>}/>


          </Routes>
        </main>
        <Footer/>
      </div>
    </section>
    
  )
}

export default App
