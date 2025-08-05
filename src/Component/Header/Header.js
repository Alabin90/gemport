"use client";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white text-black py-2">
      <div className="container mx-auto px-4 text-center">
        <div className="flex flex-wrap justify-center gap-6 mb-6">
          <a href="#home" className="hover:text-purple-400 transition">Home</a>
          <a href="#about" className="hover:text-purple-400 transition">About</a>
          <a href="#skills" className="hover:text-purple-400 transition">Skills</a>
          <a href="#portfolio" className="hover:text-purple-400 transition">Portfolio</a>
          <a href="#contact" className="hover:text-purple-400 transition">Contact</a>
        </div>
      </div>
    </header>
  );
}
