// client/src/layouts/MainLayout.jsx
// Standard layout wrapping all public/user-facing pages with the Navbar
// and Footer, plus the React Router <Outlet /> for nested page content.

import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MainLayout = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default MainLayout;
