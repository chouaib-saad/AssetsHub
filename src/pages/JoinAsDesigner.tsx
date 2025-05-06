
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const JoinAsDesigner = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6">Join Our Designer Community</h1>
          <p className="text-xl mb-8 text-muted-foreground">
            Share your work, get hired for projects, and sell your digital assets to a global audience.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="card p-6">
              <h3 className="text-xl font-semibold mb-4">Sell Digital Assets</h3>
              <ul className="space-y-2">
                <li>• Upload and sell your designs</li>
                <li>• Set your own prices</li>
                <li>• Reach global customers</li>
              </ul>
            </div>

            <div className="card p-6">
              <h3 className="text-xl font-semibold mb-4">Get Hired</h3>
              <ul className="space-y-2">
                <li>• Create a professional portfolio</li>
                <li>• Connect with clients</li>
                <li>• Work on exciting projects</li>
              </ul>
            </div>
          </div>

          <form className="space-y-6 card p-8">
            <h2 className="text-2xl font-bold mb-6">Apply as a Designer</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Full Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full p-2 rounded-md border bg-background"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full p-2 rounded-md border bg-background"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="portfolio" className="text-sm font-medium">Portfolio URL</label>
                <input
                  type="url"
                  id="portfolio"
                  className="w-full p-2 rounded-md border bg-background"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="specialty" className="text-sm font-medium">Specialty</label>
                <select
                  id="specialty"
                  className="w-full p-2 rounded-md border bg-background"
                  required
                >
                  <option value="">Select specialty</option>
                  <option value="ui-design">UI Design</option>
                  <option value="illustration">Illustration</option>
                  <option value="3d">3D Design</option>
                  <option value="motion">Motion Design</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="about" className="text-sm font-medium">About You</label>
              <textarea
                id="about"
                rows={4}
                className="w-full p-2 rounded-md border bg-background"
                required
              ></textarea>
            </div>
            <Button type="submit" size="lg" className="w-full">
              Submit Application
            </Button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default JoinAsDesigner;
