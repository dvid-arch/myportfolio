import me from '../assets/me.jpg'

function AboutMe() {
    return (
        <div className='p-8 flex gap-4' id='aboutme'>
            <span className="text-red-400 text-4xl font-mono hidden md:block">01.</span>
            <div>

                <h1 className="text-4xl font-bold mb-8  text-white flex gap-2">
                    <span className="text-red-400 text-4xl font-mono  md:hidden">01.</span>
                    About Me
                </h1>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ">
                    {/* Content */}
                    <div>


                        <div className="space-y-6 text-gray-300 leading-relaxed">
                            <p>
                                I'm an experienced Software Engineer with over 5 years of
                                programming experience and 4 years of professional experience
                                building elegant UIs and crafting great APIs.
                            </p>

                            <p>
                                On the frontend, I use frameworks like Vue.js and React.js to
                                consume APIs and build scalable applications and on the backend,
                                I'm skilled in building RESTful APIs, implementing continuous
                                integration and delivery using Github Actions and Circle CI.
                            </p>

                            <p>
                                I'm an avid fan of test-driven development and I believe that no
                                feature is complete unless it is adequately tested.
                            </p>

                            <p>
                                I love programming, coffee, gaming and everything in-between.
                            </p>
                        </div>
                    </div>

                    {/* Profile Image */}
                    <div className="flex justify-center lg:justify-end">
                        <div className="relative w-full">
                            {/* Terminal-style frame */}
                            <div className="bg-gray-800 w-full rounded-lg shadow-2xl pb-4 ">
                                {/* Terminal header */}
                                <div className="bg-gray-700 rounded-t-lg px-4 py-2 mb-4 flex items-center space-x-2">
                                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                </div>

                                {/* Image container */}
                                <div className="w-full bg-gray-900 rounded-b-lg ">
                                    <img src={me} alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AboutMe