import Image from "next/image";
import bgImage from '../public/images/bg-welcome.jpg'

export default function Home() {
  return (
    <>
      <section className="flex flex-col items-center text-center pt-20 px-6 " style={{
        backgroundImage: `url(${bgImage.src})`,
        backgroundSize:`cover`,
        backgroundPosition:`center`,
        backgroundRepeat:`no-repeat`,
        boxShadow: `0px 4px 15px rgba(0, 0, 0, 0.2)`,
        height:`60vh`,
        
      }}>
        <h2 className="text-5xl font-extrabold leading-tight">
          Welcome to <span className="text-yellow-300">Uchat</span>
        </h2>
        <p className="mt-4 text-lg max-w-2xl">
          Experience seamless communication like never before. Connect with
          friends, family, and colleagues effortlessly on a platform built for
          you.
        </p>
        <div className="mt-6">
          <a
            href="/get-started"
            className="bg-yellow-300 text-gray-800 px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-400 transition-all duration-300"
          >
            Get Started
          </a>
          <a
            href="#features"
            className="ml-4 bg-transparent border border-yellow-300 px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-300 hover:text-gray-800 transition-all duration-300"
          >
            Learn More
          </a>
        </div>
      </section>

      <section id="features" className="container mx-auto px-6 py-16 text-center">
        <h3 className="text-3xl font-bold">Why Choose Uchat?</h3>
        <p className="mt-4 text-lg text-gray">
          Discover features that make communication effortless.
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white text-gray-800 rounded-lg shadow-lg p-6">
            <h4 className="text-xl font-bold">Instant Messaging</h4>
            <p className="mt-2">Connect in real-time with fast, reliable chat features.</p>
          </div>
          <div className="bg-white text-gray-800 rounded-lg shadow-lg p-6">
            <h4 className="text-xl font-bold">Media Sharing</h4>
            <p className="mt-2">Easily share photos, videos, and documents.</p>
          </div>
          <div className="bg-white text-gray-800 rounded-lg shadow-lg p-6">
            <h4 className="text-xl font-bold">Group Chats</h4>
            <p className="mt-2">Stay connected with friends, family, and teams.</p>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-6">
        <div className="container mx-auto text-center">
          <p>&copy; 2025 Uchat. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}


export const metadata = {
  title: 'Uchat - Home',
  description: 'Uchat gives you a platform to connct the world!',
}