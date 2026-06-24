// client/src/layouts/AdminLayout.jsx
// Layout for admin-only pages: includes the main Navbar plus an admin
// sidebar/tab strip for navigating dashboard sections.

import { Outlet, NavLink } from 'react-router-dom';
import Navbar from '../components/Navbar';

const tabClass = ({ isActive }) =>
  `whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
    isActive ? 'bg-primary text-white' : 'bg-white/5 text-webwhite/70 hover:bg-white/10'
  }`;

const AdminLayout = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="flex-1">
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <h1 className="comic-heading mb-6 text-3xl text-primary">🕷 Admin Dashboard</h1>
        <Outlet />
      </div>
    </main>
  </div>
);

export default AdminLayout;
