"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const heroSlides = [
  {
    id: 1,
    title: "Build Amazing Web Solutions",
    description: "Create stunning, responsive websites that engage your users and drive business growth",
    bgImage:
      "linear-gradient(135deg, rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=600&fit=crop')",
  },
  {
    id: 2,
    title: "Mobile App Development Excellence",
    description: "Craft innovative mobile applications for iOS and Android that users love",
    bgImage:
      "linear-gradient(135deg, rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1512941691920-25bda36dc643?w=1200&h=600&fit=crop')",
  },
  {
    id: 3,
    title: "Custom Software Solutions",
    description: "Tailored software built to solve your unique business challenges",
    bgImage:
      "linear-gradient(135deg, rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=600&fit=crop')",
  },
  {
    id: 4,
    title: "DevOps & Cloud Services",
    description: "Optimize your infrastructure with modern DevOps practices and cloud solutions",
    bgImage:
      "linear-gradient(135deg, rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&h=600&fit=crop')",
  },
  {
    id: 5,
    title: "Digital Transformation",
    description: "Modernize your business with cutting-edge technology solutions",
    bgImage:
      "linear-gradient(135deg, rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=600&fit=crop')",
  },
]

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [autoplay, setAutoplay] = useState(true)

  useEffect(() => {
    if (!autoplay) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [autoplay])

  const goToSlide = (index) => {
    setCurrentSlide(index)
    setAutoplay(false)
    setTimeout(() => setAutoplay(true), 8000)
  }

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
    setAutoplay(false)
    setTimeout(() => setAutoplay(true), 8000)
  }

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    setAutoplay(false)
    setTimeout(() => setAutoplay(true), 8000)
  }

  const slide = heroSlides[currentSlide]

  return (
    <section className="relative w-full h-screen overflow-hidden bg-foreground">
      {/* Carousel Slides */}
      <div className="relative w-full h-full">
        {heroSlides.map((item, index) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: item.bgImage,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Orange Overlay Box - Left Side */}
            <div className="absolute inset-0 flex items-center justify-start p-8 md:p-16">
              <div className="max-w-md">
                <div className="bg-amber-500 text-white rounded-lg p-8 md:p-12 relative">
                  {/* Decorative dots pattern */}
                  <div className="absolute -left-2 -top-2 w-16 h-16 opacity-20">
                    <div className="grid grid-cols-4 gap-2">
                      {[...Array(16)].map((_, i) => (
                        <div key={i} className="w-2 h-2 bg-white rounded-full"></div>
                      ))}
                    </div>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4 relative z-10">{item.title}</h2>
                  <p className="text-base md:text-lg leading-relaxed relative z-10 opacity-95">{item.description}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-40 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all backdrop-blur"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-40 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all backdrop-blur"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Carousel Dots - Bottom Center */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-40 flex gap-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all rounded-full ${
              index === currentSlide ? "bg-white w-10 h-3" : "bg-white/50 hover:bg-white/75 w-3 h-3"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
