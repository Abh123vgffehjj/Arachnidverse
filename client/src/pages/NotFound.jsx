// client/src/pages/NotFound.jsx
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
    <h1 className="comic-heading text-6xl text-primary">404</h1>
    <p className="mt-4 text-xl text-webwhite/80">
      Looks like you've fallen into the wrong dimension.
    </p>
    <Link
      to="/"
      className="mt-6 rounded-full bg-primary px-6 py-3 font-bold text-white shadow-glass transition-transform hover:scale-105"
    >
      Back to Home Dimension
    </Link>
  </div>
);

export default NotFound;
