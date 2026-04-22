import React from 'react';
import { useNavigate } from 'react-router-dom';

// ✅ Req #1 — Separate component
// ✅ Req #2 — Props

function ChefCard({ chef }) {
  const navigate = useNavigate();

  return (
    <div className="chef-card">
      <p className="chef-cuisine">{chef.cuisine}</p>
      <h2 className="chef-name">{chef.name}</h2>
      <p className="chef-count">🍽 {chef.recipes.length} Recipes</p>
      <button
        className="btn-primary"
        onClick={() => navigate(`/chefs/${chef.id}/recipes`)}
      >
        View Recipes →
      </button>
    </div>
  );
}

export default ChefCard;
