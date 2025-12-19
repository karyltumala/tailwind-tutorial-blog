export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100">
      {/* Navigation Menu */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-teal-600">Tailwind Tutorial Blog</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#buttons" className="text-gray-700 hover:text-teal-600 transition">Buttons</a>
              <a href="#colors" className="text-gray-700 hover:text-teal-600 transition">Colors</a>
              <a href="#layouts" className="text-gray-700 hover:text-teal-600 transition">Layouts</a>
              <a href="#typography" className="text-gray-700 hover:text-teal-600 transition">Typography</a>
            </div>
            <button className="md:hidden">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
            Learn Tailwind CSS Step by Step
          </h1>
          <p className="text-xl text-gray-700 mb-8">
            A beginner-friendly guide to creating beautiful and responsive web pages using Tailwind CSS.
          </p>
        </div>

        {/* Buttons Section */}
        <section id="buttons" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Step 1: Buttons</h2>
          <p className="text-gray-700 mb-4">
            Buttons are one of the easiest components to style with Tailwind. You can control colors, spacing, hover effects, and rounded corners directly with classes.
          </p>
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex flex-wrap gap-4">
              <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition">
                Primary Button
              </button>
              <button className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-2 px-4 rounded transition">
                Success Button
              </button>
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded transition">
                Warning Button
              </button>
              <button className="border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-white font-bold py-2 px-4 rounded transition">
                Outline Button
              </button>
            </div>
          </div>
        </section>

        {/* Colors Section */}
        <section id="colors" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Step 2: Color Palette</h2>
          <p className="text-gray-700 mb-4">
            Tailwind provides a rich color palette. You can use colors for backgrounds, text, borders, and more. Here’s an example:
          </p>
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              <div className="text-center">
                <div className="w-full h-24 bg-green-500 rounded-lg mb-2"></div>
                <p className="text-sm font-medium">Green</p>
              </div>
              <div className="text-center">
                <div className="w-full h-24 bg-teal-500 rounded-lg mb-2"></div>
                <p className="text-sm font-medium">Teal</p>
              </div>
              <div className="text-center">
                <div className="w-full h-24 bg-orange-500 rounded-lg mb-2"></div>
                <p className="text-sm font-medium">Orange</p>
              </div>
              <div className="text-center">
                <div className="w-full h-24 bg-purple-500 rounded-lg mb-2"></div>
                <p className="text-sm font-medium">Purple</p>
              </div>
              <div className="text-center">
                <div className="w-full h-24 bg-pink-500 rounded-lg mb-2"></div>
                <p className="text-sm font-medium">Pink</p>
              </div>
              <div className="text-center">
                <div className="w-full h-24 bg-yellow-500 rounded-lg mb-2"></div>
                <p className="text-sm font-medium">Yellow</p>
              </div>
            </div>
          </div>
        </section>

        {/* Layouts Section */}
        <section id="layouts" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Step 3: Layouts</h2>
          <p className="text-gray-700 mb-4">
            Tailwind makes responsive layouts simple using <code>grid</code> and <code>flex</code> utilities. You can create layouts that adjust automatically to different screen sizes.
          </p>

          {/* Grid Example */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h3 className="text-xl font-bold mb-4">Grid Layout Example</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-green-400 text-white p-6 rounded-lg">Card 1</div>
              <div className="bg-teal-400 text-white p-6 rounded-lg">Card 2</div>
              <div className="bg-orange-400 text-white p-6 rounded-lg">Card 3</div>
            </div>
          </div>

          {/* Flex Example */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h3 className="text-xl font-bold mb-4">Flex Layout Example</h3>
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="bg-green-500 text-white p-4 rounded-lg">Item 1</div>
              <div className="bg-teal-500 text-white p-4 rounded-lg">Item 2</div>
              <div className="bg-orange-500 text-white p-4 rounded-lg">Item 3</div>
              <div className="bg-purple-500 text-white p-4 rounded-lg">Item 4</div>
            </div>
          </div>
        </section>

        {/* Typography Section */}
        <section id="typography" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Step 4: Typography</h2>
          <p className="text-gray-700 mb-4">
            Tailwind lets you style text easily. You can change size, weight, color, and decoration with just a few classes.
          </p>
          <div className="bg-white rounded-lg shadow-md p-8 space-y-4">
            <h1 className="text-5xl font-bold text-gray-900">Heading 1</h1>
            <h2 className="text-4xl font-bold text-gray-900">Heading 2</h2>
            <h3 className="text-3xl font-bold text-gray-900">Heading 3</h3>
            <p className="text-xl text-gray-700">This is a large paragraph with text-xl class.</p>
            <p className="text-base text-gray-600">This is a normal paragraph with text-base class.</p>
            <p className="text-sm text-gray-500">This is small text with text-sm class.</p>
            <p className="font-bold text-gray-900">Bold text example</p>
            <p className="italic text-gray-700">Italic text example</p>
            <p className="underline text-teal-600">Underlined text example</p>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-teal-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-lg">Built with Next.js and Tailwind CSS</p>
          <p className="text-sm text-gray-300 mt-2">My personalized Tailwind CSS Tutorial Blog</p>
        </div>
      </footer>
    </div>
  );
}
