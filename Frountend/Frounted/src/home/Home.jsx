import React from 'react'
import Navbar from '../component/Navbar'
import Banner from '../component/Banner'
import Freebox from '../component/Freebox'
import Footer from '../component/Fotter'

const Home = () => {
  return (
    <div className='bg-black h-full w-full '>
      <Navbar />
      <Banner />
      <Freebox />
      <Footer />
    </div>
  )
}

export default Home

