import { useState } from 'react'

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const filters = ['All', 'Film', 'Games', 'VR']

  const projects = [
    {
      id: 1,
      title: 'Cinematic Experience',
      category: 'Film',
      year: '2024',
      role: 'Sound Design & Music Composition',
      description: 'A breathtaking cinematic piece featuring complex sound design and an original score that enhances the narrative.',
      thumbnail: '/project1.jpg',
    },
    {
      id: 2,
      title: 'Epic Adventure Game',
      category: 'Games',
      year: '2023',
      role: 'Sound Design & Audio Implementation',
      description: 'Created immersive soundscapes for a AAA adventure game, including dynamic music systems and interactive audio.',
      thumbnail: '/project2.jpg',
    },
    {
      id: 3,
      title: 'VR Immersive Journey',
      category: 'VR',
      year: '2024',
      role: 'Spatial Audio Design',
      description: 'Designed 3D spatial audio for a VR experience, creating a fully immersive sound environment that responds to user movement.',
      thumbnail: '/project3.jpg',
    },
    {
      id: 4,
      title: 'Indie Film Score',
      category: 'Film',
      year: '2023',
      role: 'Music Composition',
      description: 'Composed original score for an independent film, working closely with the director to capture the emotional essence.',
      thumbnail: '/project4.jpg',
    },
    {
      id: 5,
      title: 'Action Game Soundtrack',
      category: 'Games',
      year: '2024',
      role: 'Music & Sound Effects',
      description: 'Developed high-energy soundtrack and impactful sound effects for an action-packed gaming experience.',
      thumbnail: '/project5.jpg',
    },
    {
      id: 6,
      title: 'VR Meditation App',
      category: 'VR',
      year: '2024',
      role: 'Ambient Sound Design',
      description: 'Created calming, spatial audio environments for a meditation VR application focused on relaxation and mindfulness.',
      thumbnail: '/project6.jpg',
    },
  ]

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter)

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          Portfolio
        </h2>
        <p className="text-xl text-gray-400 text-center mb-12">
          Explore my work across different mediums
        </p>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-primary text-white'
                  : 'bg-light-gray text-gray-300 hover:bg-gray-600'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer bg-light-gray rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-900 relative overflow-hidden">
                {/* Placeholder thumbnail */}
                <div className="w-full h-full flex items-center justify-center text-4xl">
                  🎬
                </div>
                {/* Uncomment when you have project images */}
                {/* 
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-sm text-white bg-primary px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <span className="text-gray-400 text-sm">{project.year}</span>
                </div>
                <p className="text-gray-400 text-sm">{project.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-dark-gray rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
              <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-900">
                {/* Placeholder for video/audio player */}
                <div className="w-full h-full flex items-center justify-center text-6xl">
                  🎵
                </div>
                {/* Embed your video/audio here */}
                {/* 
                <video controls className="w-full h-full">
                  <source src={`/projects/${selectedProject.id}.mp4`} type="video/mp4" />
                </video>
                */}
              </div>
            </div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-3xl font-bold mb-2">
                    {selectedProject.title}
                  </h3>
                  <span className="text-primary font-semibold">
                    {selectedProject.category} · {selectedProject.year}
                  </span>
                </div>
              </div>
              <p className="text-gray-400 mb-4">{selectedProject.role}</p>
              <p className="text-lg text-gray-300 leading-relaxed">
                {selectedProject.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

