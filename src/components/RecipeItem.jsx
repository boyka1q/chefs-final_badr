import React from 'react';

// ✅ Req #1 — Separate component
// ✅ Req #2 — Props
// ✅ Req #8 — Delete button

function RecipeItem({ recipe, onDelete }) {
  return (
    <div className="recipe-item">
      <div className="recipe-info">
        <span className="recipe-title">{recipe.title}</span>
        {recipe.description && (
          <p className="recipe-desc">{recipe.description}</p>
        )}
      </div>
      {/* ✅ Req #8 — only shows when onDelete is passed */}
      {onDelete && (
        <button className="btn-delete" onClick={() => onDelete(recipe.id)}>
          🗑 Delete
        </button>
      )}
    </div>
  );
}

export default RecipeItem;
