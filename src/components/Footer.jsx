import { faFacebook, faInstagram, faXTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#0B3037] to-[#134E5E] text-gray-300 px-8 py-12 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

        <div>
          <h2 className="text-xl font-bold mb-3 text-white" style={{fontFamily:'Inria Serif'}}>NIVRA</h2>
          <p className="mb-4 text-sm">
            Music for every mood, every moment.
          </p>
          <div className="flex space-x-4 text-lg">
            <a href="https://instagram.com" className="hover:text-teal-400"><FontAwesomeIcon icon={faInstagram} /></a>
            <a href="https://twitter.com" className="hover:text-teal-400"><FontAwesomeIcon icon={faXTwitter} /></a>
            <a href="https://facebook.com" className="hover:text-teal-400"><FontAwesomeIcon icon={faFacebook} /></a>
            <a href="https://youtube.com" className="hover:text-teal-400"><FontAwesomeIcon icon={faYoutube} /></a>
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-semibold mb-3">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/about" className="hover:text-teal-400">About Us</a></li>
            <li><a href="/careers" className="hover:text-teal-400">Careers</a></li>
            <li><a href="/press" className="hover:text-teal-400">Press</a></li>
            <li><a href="/contact" className="hover:text-teal-400">Contact</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-white font-semibold mb-3">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/help" className="hover:text-teal-400">Help Center</a></li>
            <li><a href="/community" className="hover:text-teal-400">Community</a></li>
            <li><a href="/blog" className="hover:text-teal-400">Blog</a></li>
            <li><a href="/developers" className="hover:text-teal-400">Developers</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-white font-semibold mb-3">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/privacy" className="hover:text-teal-400">Privacy Policy</a></li>
            <li><a href="/terms" className="hover:text-teal-400">Terms of Service</a></li>
            <li><a href="/cookies" className="hover:text-teal-400">Cookie Policy</a></li>
            <li><a href="/gdpr" className="hover:text-teal-400">GDPR</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Nivra Music Mood Matcher. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
