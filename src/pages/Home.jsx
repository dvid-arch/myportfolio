import React from 'react'
import Nav from '../components/Nav'
import Portfolio from '../components/Hero'
import AboutMe from '../components/AboutMe'
import WorkExperience from '../components/WhereIveWorked'
import Articles from '../components/Articles'
import Contact from '../components/Contact'


function Home() {
    return (
        <>
            <div className='bg-black max-w-[1440px] mx-auto'>
                <Nav />
                <Portfolio />
                <AboutMe />
                <WorkExperience />
                <Articles />
                <Contact />
               
            </div>
        </>
    )
}

export default Home