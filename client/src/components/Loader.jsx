// client/src/components/Loader.jsx
// A reusable spinner with a "web" themed animation, used during data fetches.

const Loader = ({ fullScreen = false }) => {
  return (
    <div
      className={`flex items-center justify-center ${
        fullScreen ? 'min-h-screen' : 'py-12'
      }`}
    >
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-4 border-secondary" />
        <div className="absolute inset-0 rounded-full border-4 border-t-primary border-r-transparent border-b-transparent border-l-transparent animate-spin" />
      </div>
    </div>
  );
};

export default Loader;
