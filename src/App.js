import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/auth-context';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ChefRecipes from './pages/ChefRecipes';
import MyRecipes from './pages/MyRecipes';
import Auth from './pages/Auth';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/"                      element={<Home />} />
          <Route path="/chefs/:chefId/recipes" element={<ChefRecipes />} />
          <Route path="/my-recipes"            element={<MyRecipes />} />
          <Route path="/auth"                  element={<Auth />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
