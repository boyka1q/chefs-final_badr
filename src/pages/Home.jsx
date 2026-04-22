import React, { useState, useEffect } from 'react';
import ChefsList from '../components/ChefsList';

// ✅ Req #9  — Page 1 (route: /)
// ✅ Req #12 — useEffect to load chefs on mount

const DUMMY_CHEFS = [
  {
    id: 'c1',
    name: 'Chef Mohamed',
    cuisine: 'Egyptian Cuisine',
    recipes: [
      { id: 'r1', title: 'Koshari',  description: 'A popular Egyptian street food made with rice, lentils, and pasta topped with spicy tomato sauce and crispy fried onions.' },
      { id: 'r2', title: 'Molokhia', description: 'A hearty green soup made from jute leaves cooked with chicken broth, served over white rice.' },
      { id: 'r3', title: 'Hawawshi', description: 'Spiced minced meat stuffed inside crispy baked bread, seasoned with onions, peppers, and Egyptian spices.' },
    ],
  },
  {
    id: 'c2',
    name: 'Chef Yasser',
    cuisine: 'Egyptian Cuisine',
    recipes: [
      { id: 'r4', title: 'Ful Medames', description: 'Slow-cooked fava beans seasoned with garlic, lemon juice, and olive oil — the classic Egyptian breakfast dish.' },
      { id: 'r5', title: 'Taameya',     description: 'Egyptian falafel made from ground fava beans mixed with fresh herbs and spices, fried until golden and crispy.' },
      { id: 'r6', title: 'Moussaka',    description: 'Layers of fried eggplant with onions and tomatoes in a rich tomato sauce, served warm or cold.' },
    ],
  },
  {
    id: 'c3',
    name: 'Chef Layla',
    cuisine: 'Egyptian Cuisine',
    recipes: [
      { id: 'r7',  title: "Om Ali",   description: "Egypt's beloved warm dessert made with puff pastry, milk, cream, nuts, and coconut — baked until golden." },
      { id: 'r8',  title: 'Basbousa', description: "A semolina cake soaked in sugar syrup and topped with almonds, one of Egypt's most famous sweet treats." },
      { id: 'r9',  title: 'Konafa',   description: 'Crispy shredded pastry filled with cream or cheese, drenched in sweet syrup and garnished with pistachios.' },
      { id: 'r10', title: 'Qatayef',  description: 'Stuffed pancakes filled with nuts or sweet cheese, fried or baked then dipped in sugar syrup.' },
    ],
  },
  {
    id: 'c4',
    name: 'Chef Nadia',
    cuisine: 'Egyptian Cuisine',
    recipes: [
      { id: 'r11', title: 'Lentil Soup',        description: 'Creamy yellow lentil soup blended with sautéed onions, cumin, and a squeeze of lemon — a comforting classic.' },
      { id: 'r12', title: 'Stuffed Grape Leaves', description: 'Tender grape leaves filled with seasoned rice and minced meat, slow-cooked with lemon juice until perfectly tender.' },
    ],
  },
];

function Home() {
  const [chefs, setChefs] = useState([]);

  // ✅ Req #12 — useEffect loads data when page mounts
  useEffect(() => {
    setChefs(DUMMY_CHEFS);
  }, []);

  return (
    <div className="page">
      <h1 className="page-title">All Chefs 👨‍🍳</h1>
      <p className="page-subtitle">Discover the masters behind authentic Egyptian cuisine</p>
      {/* ✅ Req #2 — passes chefs as props */}
      <ChefsList chefs={chefs} />
    </div>
  );
}

export default Home;
export { DUMMY_CHEFS };
