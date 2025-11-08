export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Film Director',
      company: 'Cinema Studios',
      quote:
        'Mykyta brought our film to life with his incredible sound design. Every moment was enhanced by his attention to detail and creative vision.',
      avatar: '👩‍🎬',
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Game Producer',
      company: 'GameDev Studios',
      quote:
        'Working with Mykyta was a game-changer. His spatial audio design for our VR project created an unparalleled immersive experience.',
      avatar: '👨‍💻',
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Creative Director',
      company: 'VR Experiences',
      quote:
        'The audio work Mykyta delivered exceeded all expectations. He truly understands how sound can transform a narrative experience.',
      avatar: '👩‍🎨',
    },
  ]

  const clients = [
    { name: 'Cinema Studios', logo: '🎬' },
    { name: 'GameDev Studios', logo: '🎮' },
    { name: 'VR Experiences', logo: '🥽' },
    { name: 'Indie Films Co', logo: '📽️' },
    { name: 'Audio Labs', logo: '🎚️' },
    { name: 'Creative Media', logo: '🎨' },
  ]

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark">
      <div className="max-w-7xl mx-auto">
        {/* Testimonials */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          Testimonials
        </h2>
        <p className="text-xl text-gray-400 text-center mb-12">
          What clients say about working with me
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-light-gray rounded-xl p-6 hover:bg-gray-700 transition-colors duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">{testimonial.avatar}</div>
                <div>
                  <h3 className="font-bold text-lg">{testimonial.name}</h3>
                  <p className="text-gray-400 text-sm">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
              <p className="text-gray-300 italic leading-relaxed">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>

        {/* Clients */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Clients
          </h2>
          <p className="text-xl text-gray-400 text-center mb-12">
            Trusted by leading studios and creators
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {clients.map((client, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center p-6 bg-light-gray rounded-xl hover:bg-gray-700 transition-colors duration-300"
              >
                <div className="text-5xl mb-3">{client.logo}</div>
                <div className="text-center text-gray-300 font-medium text-sm">
                  {client.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

