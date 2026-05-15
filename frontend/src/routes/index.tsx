import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "@/pages/Login";
import Home from "@/pages/Home";
import { PrivateRoute } from "./PrivateRoute";
import { PublicRoute } from "./PublicRoute";
import Register from "@/pages/Register";
import NotFound from "@/pages/NotFound";
import New from "@/pages/New";
import Edit from "@/pages/Edit";


export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<NotFound />} />

        <Route path="/login" element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } />
        <Route path="/register" element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        } />

        <Route path="/" element={
          <PrivateRoute>
            <Home />
          </PrivateRoute>
        } />

        <Route path="/new" element={
          <PrivateRoute>
            <New />
          </PrivateRoute>
        } />

        <Route path="/edit/:id" element={
          <PrivateRoute>
            <Edit />
          </PrivateRoute>
        } />

      </Routes>
    </BrowserRouter>
  );
}