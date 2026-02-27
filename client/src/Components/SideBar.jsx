import React from 'react';

const SideBar = () => {
  const categories = [
    'electronics',
    'fashion',
    'living',
    'beauty',
    'sport',
    'toys',
    'automotive',
    'books',
    'food',
    'special',
  ];
  const [selectedCategory, setSelectedCategory] = React.useState(null);

  return (
    <aside className="w-1/4 border-r border-gray-200 py-10 pr-5">
      <ul className="flex flex-col gap-4 font-medium">
        {categories.map(category => (
          <li
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`flex justify-between items-center cursor-pointer m-2 capitalize ${selectedCategory === category ? 'text-red-500' : 'text-black'}`}
          >
            {category}
            {/* The arrow only shows up if this item is the selected one! */}
            {selectedCategory === category && (
              <span className="text-xl">›</span>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default SideBar;
