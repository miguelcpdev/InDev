import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PrivateRoute from "./PrivateRoute";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Profile from "../pages/Profile";
import Projects from "../pages/Projects";
import ProjectDetail from "../pages/ProjectDetail";
import PostDetail from "../pages/PostDetail";
import Ranking from "../pages/Ranking";
import Register from "../pages/Register";
import Posts from "../pages/Posts"

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/ranking" element={<Ranking />} />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search" element={<Navigate to="/projects" replace />} />
        <Route path="/game/:id" element={<Navigate to="/projects" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
