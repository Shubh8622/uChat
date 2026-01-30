import React from 'react'
import { Button } from "@/components/ui/button"
import Link from 'next/link';

const Forums = () => {
    const forums = [
        {
          title: "Python",
          description: "Let's discuss everything related to Python.",
          icon: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg",
          slug: "python-new",
        },
        {
          title: "JavaScript",
          description: "Learn and share JavaScript knowledge.",
          icon: "https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg",
          slug: "js-new",
        },
        {
          title: "React",
          description: "Build amazing user interfaces with React.",
          icon: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
          slug: "react-new",
        },
        {
          title: "CSS",
          description: "Explore the world of designing and CSS.",
          icon: "https://upload.wikimedia.org/wikipedia/commons/6/62/CSS3_logo.svg",
          slug: "css-new",
        },
        {
          title: "Web Development",
          description: "Discuss front-end, back-end, and full-stack web development.",
          icon: "https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg",
          slug: "web-new",
        },

        {
            title: "Express",
            description: "Discuss web development by using Express (Node Framework).",
            icon: "https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg",
            slug: "express-new",
          },
      ];
  return (
    <>
        <div className="min-h-screen bg-gray-50 py-10">
            {/* Hero Section */}
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-gray-800">Discussion Forums</h1>
                <p className="text-gray-600 mt-4">
                Join the conversation on various topics and share your knowledge.
                </p>
            </div>

            {/* Cards Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 lg:px-20 justify-center">
                {forums.map((forum, index) => (
                <div
                    key={index}
                    className="bg-gray-200 shadow-md rounded-lg p-6 text-center transition-transform duration-300 transform hover:scale-105"
                >
                    <img
                    src={forum.icon}
                    alt={`${forum.title} logo`}
                    className="h-10 mx-auto mb-4"
                    />
                    <h2 className="text-xl font-bold text-gray-800">{forum.title}</h2>
                    <p className="text-gray-600 mt-2">{forum.description}</p>
                    <Link href={`/forum/${forum.slug}`}>
                        <Button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                        Discuss now
                        </Button>
                    </Link>
                </div>
                ))}
            </div>
        </div>

        <footer className="bg-gray-900 text-gray-400 py-6">
            <div className="container mx-auto text-center">
            <p>&copy; 2025 Uchat. All rights reserved.</p>
            </div>
        </footer>
    </>
  )
}

export default Forums

export const metadata = {
    title: 'Uchat - Forums',
    description: 'Uchat gives you a platform to connct the world!',
  }