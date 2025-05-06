
import { categories, Category } from '@/data/data';

interface CategoryFilterProps {
  selectedCategory: Category | null;
  onCategoryChange: (category: Category | null) => void;
}

const CategoryFilter = ({ selectedCategory, onCategoryChange }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-3 py-4">
      <button 
        className={`filter-pill ${selectedCategory === null ? 'active' : ''}`}
        onClick={() => onCategoryChange(null)}
      >
        All Categories
      </button>
      
      {categories.map((category) => (
        <button 
          key={category.id}
          className={`filter-pill ${selectedCategory === category.id ? 'active' : ''}`}
          onClick={() => onCategoryChange(category.id)}
        >
          {category.icon} {category.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
