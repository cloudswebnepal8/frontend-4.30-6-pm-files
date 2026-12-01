import { FaFacebook, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa"
import { Link } from "react-router-dom"

function Hero() {
    return (
        <div className="flex min-h-screen sm:flex-row flex-col-reverse justify-center gap-8 items-center ">
            {/* left contents  */}
            <div>

                {/* headings and paragraphs  */}
                <div className="flex justify-center items-center flex-col gap-4 max-w-3xl px-4">
                    <h1 className="text-blue-400 sm:text-3xl text-xl uppercase font-bold">Devin Nepal</h1>
                    <h2 className="text-xl font-semibold text-gray-400">Full Stack Developer and Trainer</h2>
                    <p className="px-4 leading-8 text-justify text-gray-700">I design highly scalable and responsive web applications using MongoDB , Express , React and Nodejs.I have 2 years of experience of working as a Full Stack Developer and instructor in Clouds Web Nepal Pvt. Ltd.</p>
                </div>

                {/* buttons  */}
                <div className="flex gap-4 justify-center py-4">
                    <a href="cv.pdf" download>

                        <button className="bg-blue-500 px-6 py-3 text-white font-semibold">Download CV</button>


                    </a>

                    <Link to="/projects">


                        <button className="border border-gray-300 px-4 py-2">View Projects</button>

                    </Link>



                </div>

                {/* social contacts  */}
                <div className="flex gap-8 justify-center py-4 text-xl sm:text-3xl">
                    <a href="https://www.facebook.com/" target="_blank"><FaFacebook /></a>
                    <a href="https://www.github.com/" target="_blank"><FaGithub /></a>
                    <a href="https://www.linkedin.com/" target="_blank"><FaLinkedin /></a>
                    <a href="https://www.twitter.com/" target="_blank"><FaTwitter /></a>
                </div>


            </div>


            {/* right contents  */}
            <div>
                <img src="profile.png" alt="Devin nepal" className="h-50 w-50 sm:h-100 sm:w-100 rounded-full mt-15 sm:mt-0" />
            </div>
        </div>
    )
}

export default Hero