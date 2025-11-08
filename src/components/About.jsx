export default function About() {
  const skills = [
    { name: 'Sound Design', icon: '🎵' },
    { name: 'Mixing', icon: '🎚️' },
    { name: 'Mastering', icon: '🎛️' },
    { name: 'VR/AR Audio', icon: '🥽' },
  ]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-gray">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Portrait/Video */}
          <div className="relative">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              {/* Placeholder for portrait - replace with actual image/video */}
              <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                <div className="text-6xl">🎬</div>
              </div>
              {/* Uncomment when you have a portrait image */}
              {/* 
              <img
                src="/portrait.jpg"
                alt="Mykyta Budenko"
                className="w-full h-full object-cover"
              />
              */}
            </div>
          </div>

          {/* Right Column - Biography and Skills */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
            <div className="space-y-4 text-lg text-gray-300 leading-relaxed mb-8">
              <p>
                I'm a passionate sound designer and composer dedicated to creating
                immersive audio experiences that enhance storytelling across film,
                games, and virtual reality.
              </p>
              <p>
                With years of experience in the industry, I specialize in crafting
                unique soundscapes that bring worlds to life. From subtle ambient
                textures to powerful cinematic moments, every project receives
                meticulous attention to detail.
              </p>
              <p>
                My work spans multiple genres and formats, always with the goal of
                creating emotional connections between the audience and the content
                through carefully designed audio.
              </p>
            </div>

            {/* Skills Section */}
            <div>
              <h3 className="text-2xl font-semibold mb-6">Key Skills</h3>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center p-6 bg-light-gray rounded-xl hover:bg-gray-700 transition-colors duration-300"
                  >
                    <div className="text-4xl mb-3">{skill.icon}</div>
                    <div className="text-center font-medium">{skill.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

