import {
  MapPin,
  Mail,
  Phone,
  ShieldCheck
} from "lucide-react";

function Footer() {

  return (

    <footer className="bg-neutral text-neutral-content">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Project Info */}

          <div>

            <div className="flex items-center gap-3 mb-4">

              <ShieldCheck
                size={32}
                className="text-primary"
              />

              <h2 className="text-2xl font-bold">

                CivicIssue

              </h2>

            </div>

            <p className="text-gray-300">

              A platform that empowers citizens
              to report civic issues and helps
              government authorities resolve them
              efficiently through location-based
              complaint management.

            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-bold mb-4">

              Quick Links

            </h3>

            <ul className="space-y-3">

              <li>
                <a href="/" className="hover:text-primary">
                  Home
                </a>
              </li>

              <li>
                <a href="/login" className="hover:text-primary">
                  Login
                </a>
              </li>

              <li>
                <a href="/signup" className="hover:text-primary">
                  Register
                </a>
              </li>

            </ul>

          </div>

          {/* Services */}

          <div>

            <h3 className="text-xl font-bold mb-4">

              Services

            </h3>

            <ul className="space-y-3">

              <li>Road Issues</li>

              <li>Water Leakage</li>

              <li>Drainage Problems</li>

              <li>Streetlight Issues</li>

              <li>Garbage Management</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-bold mb-4">

              Contact

            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3">

                <MapPin size={18} />

                <span>
                  India
                </span>

              </div>

              <div className="flex items-center gap-3">

                <Mail size={18} />

                <span>
                  support@civicissue.com
                </span>

              </div>

              <div className="flex items-center gap-3">

                <Phone size={18} />

                <span>
                  +91 XXXXX XXXXX
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-gray-700 mt-12 pt-6 text-center">

          <p>

            © {new Date().getFullYear()} CivicIssue.
            All Rights Reserved.

          </p>

        </div>

      </div>

    </footer>

  );
}

export default Footer;