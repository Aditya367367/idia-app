import Link from "next/link";
import Head from "next/head";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Head>
        <title>Idea Board - Share and Discover Brilliant Ideas</title>
        <meta name="description" content="A platform to share your ideas and discover brilliant concepts from others" />
      </Head>
      
      <div className="min-h-screen flex flex-col">
        {/* Navigation */}
        <nav className="bg-white shadow-sm py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-blue-600">💡 IdeaBoard</span>
            </div>
            <Link href="/app">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Launch App
              </button>
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="md:w-1/2 mb-10 md:mb-0">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                  Transform Your Ideas Into Reality
                </h1>
                <p className="text-xl mb-8 opacity-90">
                  Share your innovative concepts, get feedback, and discover brilliant ideas from others.
                </p>
                <Link href="/app">
                  <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                    Get Started Now
                  </button>
                </Link>
              </div>
              <div className="md:w-1/2 flex justify-center">
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl shadow-lg">
                  <div className="bg-white/80 p-4 rounded-lg shadow-inner">
                    <p className="text-gray-800 font-medium">💡 What if we created a platform for sharing ideas?</p>
                    <div className="flex justify-end mt-2">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">👍 42</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">Why Use Idea Board?</h2>
              <p className="mt-4 text-xl text-gray-600">A simple yet powerful platform for ideation and collaboration</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-blue-600 text-4xl mb-4">💡</div>
                <h3 className="text-xl font-semibold mb-2">Share Ideas Instantly</h3>
                <p className="text-gray-600">Quickly capture and share your thoughts with a global audience in seconds.</p>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-blue-600 text-4xl mb-4">👍</div>
                <h3 className="text-xl font-semibold mb-2">Get Valuable Feedback</h3>
                <p className="text-gray-600">Receive upvotes and validation from the community on your best ideas.</p>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-blue-600 text-4xl mb-4">🌍</div>
                <h3 className="text-xl font-semibold mb-2">Discover Brilliance</h3>
                <p className="text-gray-600">Explore a diverse collection of innovative concepts from around the world.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Share Your Ideas?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Join our community of innovators and thought leaders. Your next big idea could change everything.
            </p>
            <Link href="/app">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Launch Idea Board
              </button>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-800 text-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>© 2023 Idea Board. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </>
  );
}
