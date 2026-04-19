import { Link } from 'react-router-dom';
import CommunityForm from '@/pages/home/components/CommunityForm';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

export default function ApplyPage() {
  return (
    <div className="relative">
      <Navbar />
      <main className="pt-20">
        {/* Breadcrumb */}
        <div className="bg-primary-900 py-4">
          <div className="container mx-auto px-6 md:px-8">
            <div className="flex items-center space-x-2 text-sm text-white/60">
              <Link to="/" className="hover:text-accent-300 transition-colors cursor-pointer">Home</Link>
              <i className="ri-arrow-right-s-line"></i>
              <span className="text-accent-300 font-medium">Join Our Community</span>
            </div>
          </div>
        </div>
        <CommunityForm />
      </main>
      <Footer />
    </div>
  );
}
