import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CompanyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary to-orange-600 py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Company</h1>
            <p className="text-xl text-white max-w-2xl mx-auto">
              Learn more about ZipZip Artisan Pickles and our commitment to quality.
            </p>
          </div>
        </div>

        {/* Navigation to Company Sections */}
        <div className="py-8 bg-white border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#about" className="px-4 py-2 text-primary hover:bg-primary hover:text-white rounded-md transition duration-300">About Us</a>
              <a href="#team" className="px-4 py-2 text-primary hover:bg-primary hover:text-white rounded-md transition duration-300">Our Team</a>
              <a href="#sustainability" className="px-4 py-2 text-primary hover:bg-primary hover:text-white rounded-md transition duration-300">Sustainability</a>
              <a href="#history" className="px-4 py-2 text-primary hover:bg-primary hover:text-white rounded-md transition duration-300">Our History</a>
            </div>
          </div>
        </div>

        {/* About Us Section */}
        <div id="about" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">About Us</h2>
                <p className="text-gray-600 mb-4">
                  Founded in 2010 by Maria Rodriguez, a third-generation pickle maker, ZipZip started as a small farmers market stand. 
                  Today, we operate from a state-of-the-art facility while maintaining the same dedication to traditional techniques 
                  that made our grandmother's pickles legendary.
                </p>
                <p className="text-gray-600 mb-4">
                  We source our vegetables from local organic farms and use only the finest spices and natural ingredients. 
                  Our commitment to quality has made us the preferred choice of pickle enthusiasts nationwide.
                </p>
                <p className="text-gray-600">
                  Every jar of ZipZip pickles is crafted with care, following time-honored recipes passed down through generations. 
                  We believe in preserving the authentic flavors of vegetables using traditional methods.
                </p>
              </div>
              <div className="md:w-1/2">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96 flex items-center justify-center">
                  <span className="text-gray-500">About Us Image</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Team Section */}
        <div id="team" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Team</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                The passionate people behind ZipZip Artisan Pickles who make it all possible.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="mx-auto mb-4">
                  <div className="bg-gray-200 border-2 border-dashed rounded-full w-32 h-32 mx-auto flex items-center justify-center">
                    <span className="text-gray-500">Maria R.</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Maria Rodriguez</h3>
                <p className="text-primary font-medium">Founder & Master Pickler</p>
                <p className="text-gray-600 mt-2">
                  Third-generation pickle maker with over 20 years of experience.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-4">
                  <div className="bg-gray-200 border-2 border-dashed rounded-full w-32 h-32 mx-auto flex items-center justify-center">
                    <span className="text-gray-500">James W.</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">James Wilson</h3>
                <p className="text-primary font-medium">Head of Operations</p>
                <p className="text-gray-600 mt-2">
                  Ensures our production runs smoothly and efficiently.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-4">
                  <div className="bg-gray-200 border-2 border-dashed rounded-full w-32 h-32 mx-auto flex items-center justify-center">
                    <span className="text-gray-500">Sarah K.</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Sarah Kim</h3>
                <p className="text-primary font-medium">Quality Assurance</p>
                <p className="text-gray-600 mt-2">
                  Maintains our high standards for every batch.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-4">
                  <div className="bg-gray-200 border-2 border-dashed rounded-full w-32 h-32 mx-auto flex items-center justify-center">
                    <span className="text-gray-500">David L.</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">David Lee</h3>
                <p className="text-primary font-medium">Sourcing Specialist</p>
                <p className="text-gray-600 mt-2">
                  Partners with local farms for the freshest ingredients.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sustainability Section */}
        <div id="sustainability" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Commitment to Sustainability</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                We believe in responsible business practices that protect our environment and support our community.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Local Sourcing</h3>
                <p className="text-gray-600">
                  We partner with local organic farms to reduce transportation emissions and support our community.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Eco-Friendly Packaging</h3>
                <p className="text-gray-600">
                  Our packaging is made from recycled materials and is fully recyclable.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Waste Reduction</h3>
                <p className="text-gray-600">
                  We minimize waste through efficient production processes and composting organic materials.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Our History Section */}
        <div id="history" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96 flex items-center justify-center">
                  <span className="text-gray-500">History Image</span>
                </div>
              </div>
              <div className="md:w-1/2">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Our History</h2>
                <p className="text-gray-600 mb-4">
                  The story of ZipZip begins with Maria Rodriguez's grandmother, who started making pickles in her kitchen over 60 years ago. 
                  Her secret recipes and traditional techniques were passed down to Maria, who perfected them over the years.
                </p>
                <p className="text-gray-600 mb-4">
                  In 2010, Maria decided to share her family's pickle-making expertise with the world by starting ZipZip at a local farmers market. 
                  The response was overwhelming, with customers praising the authentic flavors and quality.
                </p>
                <p className="text-gray-600">
                  Today, ZipZip has grown from a small market stand to a respected artisanal food company, but we've never compromised 
                  on our commitment to traditional methods and natural ingredients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}