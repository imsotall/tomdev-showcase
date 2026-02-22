export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">About TomDev</h1>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Approach</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            TomDev combines AI tools with human creativity to deliver exceptional results.
            We leverage cutting-edge AI for design, development, and content creation while
            maintaining the human touch that makes each project unique.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Based in the UK, we work with clients worldwide to transform ideas into polished
            deliverables in record time.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">What We Do</h2>
          <ul className="space-y-3">
            <li className="text-lg text-gray-700 flex items-start">
              <span className="mr-3 text-gray-900">•</span>
              <span>AI-powered design and branding</span>
            </li>
            <li className="text-lg text-gray-700 flex items-start">
              <span className="mr-3 text-gray-900">•</span>
              <span>Rapid prototyping with modern tools</span>
            </li>
            <li className="text-lg text-gray-700 flex items-start">
              <span className="mr-3 text-gray-900">•</span>
              <span>Document generation and management</span>
            </li>
            <li className="text-lg text-gray-700 flex items-start">
              <span className="mr-3 text-gray-900">•</span>
              <span>Custom software development</span>
            </li>
            <li className="text-lg text-gray-700 flex items-start">
              <span className="mr-3 text-gray-900">•</span>
              <span>Strategic consulting for AI adoption</span>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
