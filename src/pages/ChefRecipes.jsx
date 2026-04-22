import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import RecipeItem from '../components/RecipeItem';
import { DUMMY_CHEFS } from './Home';

// ✅ Req #9  — Page 2 (route: /chefs/:chefId/recipes)
// ✅ Req #10 — useParams to read chefId from URL
// ✅ Req #4  — Conditional: message if no recipes

function ChefRecipes() {
  const { chefId } = useParams(); // ✅ Req #10
  const navigate = useNavigate();

  const chef = DUMMY_CHEFS.find(c => c.id === chefId);

  // ✅ Req #4 — chef not found
  if (!chef) {
    return (
      <div className="page">
        <button className="btn-back" onClick={() => navigate('/')}>← Back</button>
        <p className="empty-msg">Chef not found.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <button className="btn-back" onClick={() => navigate('/')}>← Back</button>
      <p className="chef-cuisine">{chef.cuisine}</p>
      <h1 className="page-title">{chef.name}'s Recipes</h1>

      <div style={{ marginTop: '1.5rem' }}>
        {/* ✅ Req #4 — no recipes message */}
        {chef.recipes.length === 0 ? (
          <p className="empty-msg">This chef has no recipes yet.</p>
        ) : (
          // ✅ Req #3 — .map() with key
          chef.recipes.map((recipe, index) => (
            <div key={recipe.id} className="recipe-row">
              <span className="recipe-num">{String(index + 1).padStart(2, '0')}</span>
              {/* ✅ Req #2 — passes recipe as prop, no onDelete (read-only) */}
              <RecipeItem recipe={recipe} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ChefRecipes;
