import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import CircularGallery from './components/CircularGallery/RotatingGallery'
import WorkExperience from './components/WhereIveWorked'
import Portfolio from './components/Hero'
import Nav from './components/Nav'
import AboutMe from './components/AboutMe'
import Articles from './components/Articles'
import Contact from './components/Contact'
import BlogPost from './components/Blog'
import Blogs, { BlogDetail, BlogList } from './pages/Blogs'
import Home from './pages/Home';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/blog' element={<Blogs />} />
          <Route path='/blog/:id' element={<Blogs />} />
        </Routes>
      </Router>

    </>
  )
}

export default App
