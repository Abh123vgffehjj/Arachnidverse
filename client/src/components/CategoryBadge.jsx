// client/src/components/CategoryBadge.jsx
const CategoryBadge = ({ category }) => (
  <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-accent">
    {category}
  </span>
);

export default CategoryBadge;
