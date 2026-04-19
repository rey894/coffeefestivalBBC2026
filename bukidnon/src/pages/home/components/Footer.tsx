import { Link } from "react-router-dom";
import bcfLogoBrown from "@/assets/BCF-logo-brown.png";
import logoAIRA from "@/assets/project-aira-x-devcon-buk.png";

export default function Footer() {
  return (
    <footer className="bg-forest-700 text-white relative overflow-hidden">
      <div className="relative z-10 container mx-auto px-4 sm:px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-auto h-16 flex items-center justify-center ">
                <img
                  src={bcfLogoBrown}
                  alt="Bukidnon Coffee Festival"
                  className="h-12 w-auto object-contain brightness-0 invert"
                />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-wide">BUKIDNON</h3>
                <p className="text-sage-300 text-sm tracking-widest">
                  COFFEE FESTIVAL
                </p>
              </div>
            </div>
            <p className="text-sage-200 leading-relaxed mb-6 max-w-md text-base">
              Celebrating the finest mountain-grown coffee in the Philippines.
              Join us every year for three days of coffee, culture, and
              community in the heart of Bukidnon.
            </p>
            <p className="text-sage-200 leading-relaxed mb-6 max-w-md text-base">
              The Bukidnon Coffee Festival website is built thru the
            </p>
            <div className="w-auto h-26 flex items-center justify-left my-4 pb-6">
              <img
                src={logoAIRA}
                alt="Project AIRA"
                className="h-20 md:h-[120px] w-auto object-contain "
              />
            </div>

          </div>
          <div>
            <h4 className="text-base font-bold mb-5 text-sage-100 uppercase tracking-widest">
              Explore
            </h4>
            <ul className="space-y-3">
              {[
                ["#about", "About the Festival"],
                ["#activities", "Activities & Events"],
                ["#feature-section", "Feature Section"],
                ["#map", "Coffee Map"],
                ["#farms", "Coffee Directory"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sage-300 hover:text-orange-300 transition-colors duration-300 text-sm font-medium"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-base font-bold mb-5 text-sage-100 uppercase tracking-widest">
              Contact
            </h4>
            <div className="space-y-3 mb-6">
              <div className="flex items-start space-x-3 text-sage-300 text-sm">
                <i className="ri-map-pin-line mt-0.5 flex-shrink-0"></i>
                <span>Bukidnon Province, Philippines</span>
              </div>
              <div className="flex items-center space-x-3 text-sage-300 text-sm">
                <i className="ri-mail-line flex-shrink-0"></i>
                <span>bukidnoncoffeefestival@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 text-sage-300 text-sm">
                <i className="ri-phone-line flex-shrink-0"></i>
                <span>+63 927 360 5799</span>
              </div>
            </div>
            <a
              href="https://coffee.bukidnon.biz/register"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              <i className="ri-user-add-line"></i>
              <span>Join the Festival</span>
            </a>
          </div>
        </div>
        <div className="border-t border-forest-600/50 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-sage-400 mb-4 md:mb-0 text-sm">
              © 2026 Bukidnon Coffee Festival. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
