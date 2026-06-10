import React from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import MainFeed from '../components/MainFeed'
import WhoToFollow from '../components/WhoToFollow'

const Home = () => {
  return (
    <div className='min-h-screen bg-black overflow-hidden'>
      <Navbar />
      <div className='flex justify-between w-full'>
        <Sidebar />
        <div className='flex-1 flex justify-between gap-6 max-w-6xl mx-auto w-full'>
          <MainFeed />
          <div className='py-6 pr-6 hidden lg:block self-start'>
            <WhoToFollow />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
