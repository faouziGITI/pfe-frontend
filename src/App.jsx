import Aurora from './aurora'; // This MUST be at the top

function App() {
  // This is the function where your HTML/JSX code lives
  return (
    <main className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center">
      
      {/* 1. The Background Layer */}
      <div className="absolute inset-0 z-0">
        <Aurora
          colorStops={["#7cff67", "#f1f0f5", "#0a994f"]}
          blend={0.5}
          amplitude={1.0}
          speed={1}
        />
      </div>

      {/* 2. The Content Layer */}
      <section className="relative z-10 text-center px-4">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
          Vite + Aurora
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
          Building with React, Tailwind CSS v4, and OGL.
        </p>
        <div className="mt-10 flex gap-4 justify-center">
          <button className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform">
            Get Started
          </button>
        </div>
      </section>

    </main>
  );
}

export default App; // This MUST be at the bottom
