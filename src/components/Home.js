import React from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import '../styles/home.css';
import HomeContent from './HomeContent';

const Home = () => {
  return (
    <div className='home'>
      <Sidebar />
      <div className='home-container'>

        <Navbar />
        <HomeContent />
      </div>



    </div>
  )
}

export default Home
