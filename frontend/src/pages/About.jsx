function About() {

    const skills =[
        "HTML,CSS AND JAVASCRIPT",
        "REACT JS AND TAILWIND CSS",
        "USER INTERFACE(UI)",
        "MONGODB, EXPRESS AND NODEJS",
        "DATABASE",
        "GIT AND GITHUB",
    ]

  return (
    <div className="min-h-screen bg-white">
        
        {/* About Section */}

        <section className="px-5 pt-24 pb-6 sm:pt-22">

            {/* Heading */}

            <h1 className="text-center text-3xl sm:text-4xl font-bold text-green-500 mb-7">
                About Me
            </h1>

            {/* About Content */}

            <div className="max-w-2xl mx-auto text-gray-600 text-justify leading-8 text-sm">

                <p className="mb-6">
                Hello, I am Devin Nepal, a passionate full stack developer from Nepal. I enjoy building
                responsive and user-friendly web applications.
                </p>

                <p className="mb-8">
                I design highly scalable and responsive web
                applications using MongoDB, Express, React and Node.js. I have 2 years of experience working as a Full Stack Developer and instructor in Clouds Web Nepal Pvt. Ltd.
                </p>

            </div>

            {/* Skills Card */}

            <div className="max-w-xl mx-auto border border-gray-300 rounded-xl p-4 sm:p-5">

                <h2 className="text-center text-green-500 font-bold text-sm mb-4 uppercase">
                    My Full stack Knowledge and skills
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {skills.map((skill,index)=> (

                        <div
                            key={index}
                            className="bg-gray-200 text-gray-700 px-3 py-2 text-xs sm:text-sm rounded"
                        >
                            {skill}
                        </div>
                   ))}
                </div>
            </div>

        </section>

    </div>
  )
}

export default About