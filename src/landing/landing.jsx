import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/auth'

import NavBar from '../components/NavBar'
import Hero from '../components/Hero'
import Analytics from '../components/Analytics'
import Newsletter from '../components/Newsletter'
import Cards from '../components/cardsList'
import Footer from '../components/Footer'

const Landing = () => {
//   const { currentUser, userLoggedIn, loading } = useAuth()

//   // while auth provider is initializing don't redirect (AuthProvider already hides children during loading,
//   // but being defensive here prevents a flash)
//   if (loading) return null

//   // require authenticated user
//   if (!currentUser && !userLoggedIn) {
//     return <Navigate to="/login" replace />
//   }

  return (
    <>
      <NavBar />
      <Hero />
      <Analytics />
      <Newsletter />
      <Cards />
      <Footer />
    </>
  )
}

export default Landing