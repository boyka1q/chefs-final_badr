import React from 'react';
import ChefCard from './ChefCard';

// ✅ Req #1 — Separate component
// ✅ Req #2 — Props
// ✅ Req #3 — .map() with key
// ✅ Req #4 — Conditional rendering

function ChefsList({ chefs }) {
  // ✅ Req #4 — no chefs message
  if (!chefs || chefs.length === 0) {
    return <p className="empty-msg">No chefs found.</p>;
  }

  return (
    <div className="chefs-grid">
      {/* ✅ Req #3 — .map() with unique key */}
      {chefs.map(chef => (
        <ChefCard key={chef.id} chef={chef} />
      ))}
    </div>
  );
}

export default ChefsList;
