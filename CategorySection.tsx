import { Category } from '@/types/store';
import ProductCard from './ProductCard';
import AccountCard from './AccountCard';
import MediaCard from './MediaCard';

interface CategorySectionProps {
  category: Category;
}

const CategorySection = ({ category }: CategorySectionProps) => {
  return (
    <section id={category.id} className="py-16">
      <div className="container mx-auto px-4">
        {/* Category Header */}
        <div className="section-header">
          <div className="flex items-center justify-center mb-6">
            <div className={`text-6xl mr-4 animate-float`}>
              {category.icon}
            </div>
            <div>
              <h2 className="section-title">
                {category.name}
              </h2>
              <p className="section-subtitle">
                {category.description}
              </p>
            </div>
          </div>
        </div>

        {/* Category Banner */}
        <div className="relative rounded-2xl overflow-hidden mb-12 h-48 md:h-64">
          <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-90`}></div>
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-4xl mb-2">{category.icon}</div>
              <h3 className="heading-ar text-2xl md:text-3xl font-bold">
                {category.name}
              </h3>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {category.products.map((product) => (
            category.id === 'pubg-accounts' ? (
              <MediaCard key={product.id} product={product} />
            ) : (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(product) => {
                  // Handle add to cart logic here
                  console.log('Added to cart:', product);
                }}
              />
            )
          ))}
        </div>

        {/* Show More Button */}
        {category.products.length > 8 && (
          <div className="text-center mt-8">
            <button className="gradient-primary text-white px-8 py-3 rounded-lg font-bold hover:scale-105 transition-transform">
              عرض المزيد من {category.name}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default CategorySection;