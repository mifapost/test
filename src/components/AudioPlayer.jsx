import { useState, useRef, useEffect } from 'react'

export default function AudioPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const audioRef = useRef(null)

  const tracks = [
    {
      id: 1,
      title: 'Epic Cinematic',
      description: 'Powerful orchestral piece with dynamic range',
      duration: '3:24',
      // audioUrl: '/audio/track1.mp3',
    },
    {
      id: 2,
      title: 'Ambient Soundscape',
      description: 'Ethereal and atmospheric textures',
      duration: '4:12',
      // audioUrl: '/audio/track2.mp3',
    },
    {
      id: 3,
      title: 'Game Theme',
      description: 'Energetic soundtrack for action sequences',
      duration: '2:56',
      // audioUrl: '/audio/track3.mp3',
    },
    {
      id: 4,
      title: 'VR Experience',
      description: 'Spatial audio for immersive environments',
      duration: '5:30',
      // audioUrl: '/audio/track4.mp3',
    },
    {
      id: 5,
      title: 'Dramatic Score',
      description: 'Emotional composition for narrative moments',
      duration: '3:45',
      // audioUrl: '/audio/track5.mp3',
    },
  ]

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateProgress = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100)
      }
    }

    audio.addEventListener('timeupdate', updateProgress)
    audio.addEventListener('ended', () => {
      setIsPlaying(false)
      setProgress(0)
    })

    return () => {
      audio.removeEventListener('timeupdate', updateProgress)
      audio.removeEventListener('ended', () => {
        setIsPlaying(false)
        setProgress(0)
      })
    }
  }, [currentTrack])

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleTrackSelect = (index) => {
    setCurrentTrack(index)
    setIsPlaying(false)
    setProgress(0)
    // When audio URL is available, the audio will load automatically
  }

  return (
    <section id="audio" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-gray">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          Demo Tracks
        </h2>
        <p className="text-xl text-gray-400 text-center mb-12">
          Listen to a selection of my work
        </p>

        {/* Hidden audio element */}
        <audio
          ref={audioRef}
          src={tracks[currentTrack]?.audioUrl}
          preload="metadata"
        />

        {/* Horizontal Slider */}
        <div className="overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex gap-6 min-w-max px-4">
            {tracks.map((track, index) => (
              <div
                key={track.id}
                onClick={() => handleTrackSelect(index)}
                className={`flex-shrink-0 w-80 bg-light-gray rounded-xl overflow-hidden transition-all duration-300 cursor-pointer ${
                  currentTrack === index
                    ? 'ring-2 ring-primary shadow-xl'
                    : 'hover:bg-gray-700'
                }`}
              >
                <div className="aspect-square bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center relative group">
                  <div className="text-6xl">🎵</div>
                  {currentTrack === index ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          togglePlay()
                        }}
                        className="bg-primary hover:bg-primary/90 text-white rounded-full p-4 transition-transform hover:scale-110"
                      >
                        {isPlaying ? (
                          <svg
                            className="w-8 h-8"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                          </svg>
                        ) : (
                          <svg
                            className="w-8 h-8"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-colors">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg
                          className="w-12 h-12 text-white"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{track.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {track.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-sm">
                      {track.duration}
                    </span>
                    {currentTrack === index && (
                      <span className="text-primary text-sm font-semibold">
                        Now Playing
                      </span>
                    )}
                    {currentTrack !== index && (
                      <span className="text-gray-500 text-sm">Click to play</span>
                    )}
                  </div>
                  {currentTrack === index && (
                    <div className="mt-4">
                      <div className="w-full bg-gray-700 rounded-full h-1.5">
                        <div
                          className="bg-primary h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          ← Scroll to see more tracks →
        </div>
      </div>
    </section>
  )
}

