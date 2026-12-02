import './App.css'
import { useState } from 'react';
import Products from './data/Products'



function App() {

  const [selectedCategory, setSelectedCategory] = useState('All');

  const [searchTerm, setSearchTerm] = useState('');

    return (
        <>
            <header className="header">
              <div className="header-content">
                    <div className="brand">
                      <h1>Edukan24</h1>
                      <p>Shop locally, shop easily</p>
                    </div>

                      <div className="header-info">
                          <span>Welcome to Edukan24</span>
                      </div>
              </div>
            </header>

            <main className="pos-layout">

                <section className="pos-left-panel">
                  <div className="cart-header">
                    <h2>Shopping Cart</h2>
                      <span className="cart-count">0 Items</span>
                  </div>

                      <div className="cart-empty">
                          <p>Your cart is empty.</p>
                          <span>Add products to start shopping.</span>
                      </div>

                      <div className='cart-summary'>
                          <div className='total-row'>
                            <span>Total Amount</span>
                            <strong>₹0.00</strong>
                          </div>

                            <button className='checkout-btn'>
                              Proceed to Checkout
                            </button>
                      </div>
                </section>

                <section className="pos-right-panel">
                    <div className="products-header">
                        <h2>Find Products</h2>
                        <p>Discover products from your local shops.</p>
                    </div>

                      <div className="search-container">
                          <input
                            type="text"
                            placeholder="Search products or shops..."
                          />
                      </div>

                      <div className="category-section">
                          <h3>Categories</h3>

                            <div className="category-list">
                              <button
                                className={`category-btn ${selectedCategory === 'All' ? 'active' : ''}`}
                                onClick={() => setSelectedCategory('All')}
                              >
                                All
                              </button>
                              <button
                                  className={`category-btn ${selectedCategory === 'Vegetables' ? 'active' : ''}`}
                                  onClick={() => setSelectedCategory('Vegetables')}
                              >
                                    Vegetables
                              </button>
                              <button
                                className={`category-btn ${selectedCategory === 'Fruits' ? 'active' : ''}`}
                                onClick={() => setSelectedCategory('Fruits')}
                              >
                                    Fruits
                              </button>
                              <button
                                className={`category-btn ${selectedCategory === 'Dairy' ? 'active' : ''}`}
                                onClick={() => setSelectedCategory('Dairy')}
                              >
                                  Dairy
                              </button>
                              <button
                                  className={`category-btn ${selectedCategory === 'Groceries' ? 'active' : ''}`}
                                  onClick={() => setSelectedCategory('Groceries')}
                              >
                                Groceries
                              </button>
                              <button
                                className={`category-btn ${selectedCategory === 'Snacks' ? 'active' : ''}`}
                                onClick={() => setSelectedCategory('Snacks')}
                              >
                                Snacks
                              </button>
                            </div>
                      </div>

                          <Products selectedCategory={selectedCategory} />
                </section>

            </main>

            <footer className="footer">
                <p>© 2026 Edukan24. All rights reserved.</p>
            </footer>
        </>
    )
}

export default App
