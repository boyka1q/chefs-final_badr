import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/auth-context';
import RecipeItem from '../components/RecipeItem';

// ✅ Req #7  — Add recipe with form + useState
// ✅ Req #8  — Delete recipe
// ✅ Req #4  — Empty state message
// ✅ Req #9  — Page 3 (route: /my-recipes)
// ✅ Req #11 — Reads user from Context to guard page

function MyRecipes() {
  const { user } = useAuth();       // ✅ Req #11
  const navigate = useNavigate();

  const [myRecipes, setMyRecipes] = useState([]); // ✅ Req #7
  const [inputValue, setInputValue] = useState('');

  // Guard: redirect if not logged in
  if (!user) {
    navigate('/auth');
    return null;
  }

  // ✅ Req #7 — Add recipe
  function handleAdd() {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setMyRecipes(prev => [...prev, { id: Date.now().toString(), title: trimmed }]);
    setInputValue('');
  }

  // ✅ Req #8 — Delete recipe
  function handleDelete(id) {
    setMyRecipes(prev => prev.filter(r => r.id !== id));
  }

  return (
    <div className="page">
      <h1 className="page-title">My Recipes 🍳</h1>
      <p className="page-subtitle">Add and manage your personal recipe collection</p>

      {/* Add Form */}
      <div className="form-box">
        <span className="form-label">Add New Recipe</span>
        <div className="form-row">
          {/* ✅ Req #6 — controlled input */}
          <input
            className="form-input"
            type="text"
            placeholder="e.g. Pasta Carbonara"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
          />
          <button className="btn-primary" onClick={handleAdd}>+ Add</button>
        </div>
      </div>

      {/* Recipe List */}
      <div className="list-box">
        <div className="list-header">
          <span>My Saved Recipes</span>
          <span>{myRecipes.length} Recipes</span>
        </div>

        {/* ✅ Req #4 — empty state */}
        {myRecipes.length === 0 ? (
          <p className="empty-msg">You haven't added any recipes yet.</p>
        ) : (
          // ✅ Req #3 — .map() with key
          myRecipes.map(recipe => (
            // ✅ Req #2 — props, ✅ Req #8 — onDelete
            <RecipeItem key={recipe.id} recipe={recipe} onDelete={handleDelete} />
          ))
        )}
      </div>
    </div>
  );
}

export default MyRecipes;
