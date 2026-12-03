// Publicly mentioned dishes only — compiled from publicly visible cafe posts and diner references.
// This is NOT the cafe's verified current menu. Confirm availability, exact names, ingredients and prices with the owner.
export const MENU_SAMPLE = [
  {
    id: "platters",
    title: "Platters & Starters",
    note: "Dishes mentioned in public posts",
    items: [
      { name: "Thai Platter", description: "A platter item named in a public cafe visit video. Current contents and availability need owner confirmation." },
      { name: "Argentina Platter", description: "A World Cup event platter publicly promoted by the cafe in July 2026." },
      { name: "Spain Platter", description: "A World Cup event platter publicly promoted by the cafe in July 2026." },
      { name: "Chicken Strips", description: "Mentioned as part of the cafe's publicly promoted event platters." },
      { name: "Buffalo Wings", description: "A dish mentioned in public customer reviews." },
    ],
  },
  {
    id: "soups",
    title: "Soups & Salads",
    note: "Dishes mentioned by visitors",
    items: [
      { name: "Soup of the Day", description: "Listed in a public cafe visit video; current soup selection and price are unconfirmed." },
      { name: "Seafood Soup", description: "Listed in a public cafe visit video; current availability is unconfirmed." },
      { name: "Cream of Mushroom Soup", description: "Mentioned in public customer reviews." },
      { name: "Chicken Cashew Nut Salad", description: "Mentioned in public cafe event posts and customer reviews." },
    ],
  },
  {
    id: "mains",
    title: "Mains & Grills",
    note: "Dishes mentioned in public references",
    items: [
      { name: "Fish & Chips", description: "Mentioned in public customer reviews." },
      { name: "Fish BBQ", description: "Mentioned in public customer reviews." },
      { name: "Grilled BBQ Chicken", description: "Mentioned in a public customer review; current availability and exact menu wording need owner confirmation." },
      { name: "Chicken Reshmi Kebab", description: "Mentioned in public customer reviews." },
      { name: "Szechuan Chicken", description: "Mentioned as part of a cafe-promoted event platter in July 2026." },
      { name: "Egg Fried Rice", description: "Mentioned as part of a cafe-promoted event platter in July 2026." },
    ],
  },
  {
    id: "sides",
    title: "Breads & Sides",
    note: "Items mentioned by diners",
    items: [
      { name: "Butter Naan", description: "Mentioned in public customer reviews." },
      { name: "Garlic Naan", description: "Mentioned in public customer reviews; the price reported by a diner may be outdated." },
      { name: "Rumali Roti", description: "Mentioned in public customer reviews; the price reported by a diner may be outdated." },
      { name: "Mozzarella Cheese Stick", description: "Mentioned as part of a cafe-promoted event platter in July 2026." },
    ],
  },
];
