import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi"

function Contact() {
    return (
        <div id="contactme" className="text-white p-8 flex gap-4" >
            <span className="font-mono text-4xl hidden md:block">04</span>
            <div className="flex flex-col md:flex-row items-center gap-12 justify-between">
                <div>

                    <h2 className="text-4xl mb-6 flex gap-2">
                        <span className="text-purple-400 text-4xl font-mono  md:hidden">04.</span>
                        Contact Me
                    </h2>
                    <p className="max-w-[600px]">My inbox is always open to listen to what you have to say.
                        If you have a question or just want to say hi, I’ll try my best to get back to you!
                    </p>
                    <button className="block mt-6 py-3 px-8 border">Say Hello!</button>
                </div>

                <div className="px-8 flex-1 flex  md:flex-col flex-wrap justify-center gap-4  md:max-w-md">
                    <div className="flex gap-4 items-center"> <FiGithub /> GitHub</div>
                    <div className="flex gap-4 items-center"><FiLinkedin /> LinkedIn</div>
                    <div className="flex gap-4 items-center"><FiTwitter /> Twitter</div>
                </div>

            </div>
        </div>
    )
}

export default Contact