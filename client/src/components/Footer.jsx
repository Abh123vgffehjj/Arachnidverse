// client/src/components/Footer.jsx
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="border-t border-white/10 bg-background/80 py-8">
    <div className="mx-auto max-w-7xl px-4 text-center text-sm text-webwhite/60 lg:px-8">
      <p className="comic-heading mb-2 text-lg text-primary">ArachnidVerse</p>
      <p>Create • Publish • Connect</p>
      <p className="mt-4">
        © {new Date().getFullYear()} ArachnidVerse. An original community platform — not
        affiliated with any comic, film, or game franchise.
      </p>
      <div className="mt-3 flex justify-center gap-4 text-webwhite/70">
        <Link to="/blogs" className="hover:text-accent">
          Blogs
        </Link>
        <Link to="/register" className="hover:text-accent">
          Join
        </Link>
      </div>
    </div>
  </footer>
);

export default Footer;
