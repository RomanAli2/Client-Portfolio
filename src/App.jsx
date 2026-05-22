import './App.css'
function App() {
  const projects = [
    {
      title: "Cinematic Reels",
      image:"https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?q=80&w=1200&auto=format&fit=crop",
      desc: "High-energy short form content edited for Instagram Reels and TikTok with smooth transitions and engaging pacing.",
    },
    {
      title: "AI Video Editing",
      image:"https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop",
      desc: "Creative AI-assisted videos with advanced effects, motion graphics, subtitles, and storytelling.",
    },
    {
      title: "YouTube Content",
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMFBVodI8Vea6gWVRCElDBJxi-71CjHYC4Rg&s",
      desc: "Professional YouTube edits with sound design, color grading, cuts, overlays, and retention-focused editing.",
    },
  ];

  const skills = [
    "CapCut",
    "DaVinci Resolve",
    "AI Video Editing",
    "Color Grading",
    "Motion Graphics",
    "YouTube Editing",
    "Short Form Content",
    "Social Media Content",
  ];

  return (
    <div className="bg-white text-blue-900 min-h-screen font-sans">
      {/* Navbar */}
      <nav className="bg-[#08193F] text-white px-6 md:px-16 py-5 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-black tracking-wide">
            Ali Zain
          </h1>

          <div className="hidden md:flex items-center gap-8 font-medium text-sm">
            <a href="#" className="hover:text-blue-300 duration-300">
              Home
            </a>
            <a href="#about" className="hover:text-blue-300 duration-300">
              About
            </a>
            <a href="#project" className="hover:text-blue-300 duration-300">
              Projects
            </a>
            <a href="#service" className="hover:text-blue-300 duration-300">
              Services
            </a>
           
          </div>
        </div>
      </nav>
      {/* Hero Section */}
      <section className="bg-[#0B1F3A] text-white px-6 md:px-16 py-14 md:py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase tracking-[5px] text-sm mb-4 text-blue-100">
              Professional Video Editor
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              Ali Zain
            </h1>

            <p className="text-lg md:text-xl text-blue-100 leading-relaxed max-w-xl">
              Creative video editor with 1 year of experience creating
              cinematic edits, social media content, AI videos, and engaging
              storytelling visuals.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <button  className="bg-white text-blue-900 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 duration-300">
                Hire Me
              </button>

              
            </div>
          </div>

          <div className="flex justify-center">
            <div className="bg-white/15 backdrop-blur-lg border border-white/20 rounded-[35px] p-6 shadow-2xl w-[320px] md:w-[380px]">
              <div className="bg-white rounded-[28px] h-[420px] flex items-center justify-center overflow-hidden">
                <div className="text-center px-6">
                  <div className="w-32 h-32 rounded-full bg-blue-100 mx-auto mb-5 flex items-center justify-center text-blue-900 text-xl font-bold">
                   <img className='rounded-full h-30 w-30' src='/image_6921153d.png'/>
              
                  </div>

                  <h3 className="text-2xl font-bold text-slate-800">
                    Ali Zain
                  </h3>

                  <p className="text-slate-500 mt-2">
                    Video Editor & AI Creator
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id='about' className="px-6 md:px-16 py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl font-black mb-6 text-blue-900">
              About Me
            </h2>

            <p className="text-slate-600 leading-8 text-lg">
              I am a passionate video editor focused on creating modern,
              high-quality content for brands, creators, and businesses. I work
              on cinematic edits, social media reels, YouTube videos, and AI
              generated visual content.
            </p>

            <div className="grid grid-cols-2 gap-5 mt-10">
              <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-100">
                <h3 className="text-3xl font-black text-blue-900">1+</h3>
                <p className="text-slate-500 mt-2">Years Experience</p>
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-100">
                <h3 className="text-3xl font-black text-blue-900">30+</h3>
                <p className="text-slate-500 mt-2">Projects Completed</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[35px] p-8 shadow-xl border border-slate-100">
            <h3 className="text-3xl font-black mb-8 text-slate-800">
              Skills & Tools
            </h3>

            <div className="flex flex-wrap gap-4">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="bg-blue-100 text-blue-900 px-5 py-3 rounded-2xl font-semibold"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id='project' className="px-6 md:px-16 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-blue-900 mb-4">
              Featured Work
            </h2>
            <p className="text-slate-500 text-lg">
              Professional edits crafted with creativity and modern visuals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-[30px] overflow-hidden shadow-xl border border-slate-100 hover:-translate-y-2 duration-300"
              >
               <div className="h-52 overflow-hidden">
  <img
    className="w-full h-full object-cover"
    src={project.image}/>
</div>
                <div className="p-7">
                  <h3 className="text-2xl font-bold mb-4 text-slate-800">
                    {project.title}
                  </h3>

                  <p className="text-slate-500 leading-7">
                    {project.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id='service' className="px-6 md:px-16 py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-blue-900 mb-4">
              Services
            </h2>
            <p className="text-slate-500 text-lg">
              Editing solutions for creators, businesses, and brands.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-[30px] p-8 shadow-lg border border-slate-100">
              <h3 className="text-2xl font-bold mb-4 text-slate-800">
                Reel Editing
              </h3>
              <p className="text-slate-500 leading-7">
                Viral short-form edits optimized for Instagram, TikTok, and
                YouTube Shorts.
              </p>
            </div>

            <div className="bg-white rounded-[30px] p-8 shadow-lg border border-slate-100">
              <h3 className="text-2xl font-bold mb-4 text-slate-800">
                AI Video Creation
              </h3>
              <p className="text-slate-500 leading-7">
                AI-powered creative visuals, transitions, subtitles, and modern
                cinematic effects.
              </p>
            </div>

            <div className="bg-white rounded-[30px] p-8 shadow-lg border border-slate-100">
              <h3 className="text-2xl font-bold mb-4 text-slate-800">
                YouTube Editing
              </h3>
              <p className="text-slate-500 leading-7">
                Professional editing for YouTube videos with sound design,
                smooth cuts, and retention-focused pacing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="px-6 md:px-16 py-16 bg-[#0B1F3A] text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Let’s Work Together
          </h2>

          <p className="text-blue-100 text-lg max-w-2xl mx-auto leading-8">
            Available for freelance work, content editing, social media videos,
            and creative AI projects.
          </p>

          <div className="grid md:grid-cols-4 gap-5 mt-12">
            <a
              href="#"
              className="bg-white text-blue-900 rounded-2xl py-4 font-bold hover:scale-105 duration-300"
            >
              Fiverr
            </a>

            <a
              href="#"
              className="bg-white text-blue-900 rounded-2xl py-4 font-bold hover:scale-105 duration-300"
            >
              Instagram
            </a>

            <a
              href="#"
              className="bg-white text-blue-900 rounded-2xl py-4 font-bold hover:scale-105 duration-300"
            >
              LinkedIn
            </a>

            <a
              href="#"
              className="bg-white text-blue-900 rounded-2xl py-4 font-bold hover:scale-105 duration-300"
            >
              Facebook
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
 export default App