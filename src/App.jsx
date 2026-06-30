import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Home from './home.jsx'
import MovieDetail from './MovieDetail.jsx'
import SearchResult from './SearchResult.jsx'
import Navbar from './Navbar.jsx'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    // Clear the stored genres on a hard app reload/refresh
    sessionStorage.removeItem("current_session_genres");
  }, []);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movie/:id' element={<MovieDetail />} />
        <Route path="/search/:query" element={<SearchResult />} />

      </Routes>
    </BrowserRouter>

  )
}

export default App
