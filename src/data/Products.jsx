
import Productcard from '../components/Productcard';


function Products({ selectedCategory }) {

    console.log("Selected category in Products:", selectedCategory);
    
      const products = [
    {
        id: 1,
        name: "Tomatoes",
        price: 30,
        category: "Vegetables",
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500"
    },
    {
        id: 2,
        name: "Bananas",
        price: 40,
        category: "Fruits",
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500"
    },
    {
        id: 3,
        name: "Milk",
        price: 28,
        category: "Dairy",
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500"
    },
    {
        id: 4,
        name: "Basmati Rice",
        price: 120,
        category: "Groceries",
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500"
    }
];
    return (
        <div className="product-section">

            <div className="product-section-header">
                <h3>Available Products</h3>
                <span>{products.length} Products</span>
            </div>

            <div className="product-list">
                {products
                    .filter((product) =>
                        selectedCategory === 'All' ||
                        product.category === selectedCategory
                    )
                        .map((product) => (
                    <Productcard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>

        </div>
    );
}

export default Products;
