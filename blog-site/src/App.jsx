import { Routes, Route } from 'react-router-dom'

import PublicLayout from './layouts/PublicLayout'
import AdminLayout from './admin/AdminLayout'
import ProtectedRoute from './redirection/ProtectedRoute'

import Home from './pages/HomePage'
import Login from './pages/Login'
import Community from './pages/Community'
import CommunityPost from './pages/CommunityPost'
import YourPosts from './pages/YourPosts'
import NotFound from './pages/NotFound'

import Dashboard from './pages/admin/Dashboard'
import AdminUsers from './pages/admin/AdminUsers'
import AdminPosts from './pages/admin/AdminPosts'
import AdminAnnouncements from './pages/admin/AdminAnnoucements'


// day 8: AdminPosts, AdminAnnouncements

export default function App() {
  return (
    <Routes>
      {/* pages with the navbar and footer */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />

        {/* need a login */}
        <Route element={<ProtectedRoute />}>
          <Route path="/community" element={<Community />} />
          <Route path="/community/:slug" element={<CommunityPost />} />
          <Route path="/your-posts" element={<YourPosts />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>

      {/* login has its own full-screen design, so no navbar or footer */}
      <Route path="/login" element={<Login />} />

      {/* admin only, with the sidebar layout */}
      <Route element={<ProtectedRoute adminOnly />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="posts" element={<AdminPosts />} />
          <Route path="announcements" element={<AdminAnnouncements />} />
        </Route>
      </Route>
    </Routes>
  )
}