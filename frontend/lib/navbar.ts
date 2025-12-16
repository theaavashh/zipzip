// Utility functions for navbar management

// Default navbar configuration
export const DEFAULT_NAVBAR_ITEMS = [
  {
    id: 'products',
    name: 'Products',
    path: '/products',
    type: 'dropdown',
    sections: [
      {
        title: 'Achar',
        items: [
          { name: 'Chicken Achar', description: 'Traditional Nepali spiced chicken pickle' },
          { name: 'Buff Achar', description: 'Spicy buffalo meat pickle with authentic flavors' },
          { name: 'Pork Achar', description: 'Tender pork infused with aromatic spices' },
        ],
      },
      {
        title: 'Dry Meat',
        items: [
          { name: 'Buff Dry Meat', description: 'Dried buffalo meat with rich seasonings' },
          { name: 'Pork Dry Meat', description: 'Dehydrated pork with traditional spices' },
        ],
      },
      {
        title: 'Masala',
        items: [
          { name: 'Masala', description: 'Assorted spice blends and seasonings' },
        ],
      },
    ],
  },
  {
    id: 'company',
    name: 'Company',
    path: '/company',
    type: 'dropdown',
    items: [
      { name: 'About Us', description: 'Our story and mission' },
      { name: 'Our Team', description: 'Meet the makers' },
      { name: 'Sustainability', description: 'Our environmental commitment' },
    ],
  },
  {
    id: 'about',
    name: 'About',
    path: '#about',
    type: 'link',
  },
  {
    id: 'contact',
    name: 'Contact Us',
    path: '#contact',
    type: 'link',
  },
];

// Get navbar items from localStorage or return default
export const getNavbarItems = (): any[] => {
  if (typeof window !== 'undefined') {
    const savedItems = localStorage.getItem('navbarItems');
    return savedItems ? JSON.parse(savedItems) : DEFAULT_NAVBAR_ITEMS;
  }
  return DEFAULT_NAVBAR_ITEMS;
};

// Save navbar items to localStorage
export const saveNavbarItems = (items: any[]): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('navbarItems', JSON.stringify(items));
  }
};

// Reset navbar items to default
export const resetNavbarItems = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('navbarItems');
  }
};