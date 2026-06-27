import { createFileRoute, Link, useNavigate, useSearch } from '@tanstack/react-router'
import { useState } from 'react';

const PRODUCT_FITLERS = Object({
  category: ["all", "electronics", "bags", "apparel"],
  price: ["low to high", "high to low"],
  tags: ["all", "color", "switches", "layout", "backlight", "battery", "material"]
});

const MOCK_PRODUCTS = [
  {
    id: 1,
    title: "Minimalist Leather Backpack",
    price: 129,
    category: "bags",
    attributes: {
      color: "Matte Black",
      material: "Full-Grain Leather",
      size: "20L",
    },
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: 3,
    title: "Mechanical Ergonomic Keyboard",
    price: 159,
    category: "electronics",
    attributes: { switches: "Gateron Brown", layout: "75%", backlit: "RGB" },
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: 2,
    title: "Wireless Noise-Canceling Headphones",
    price: 299,
    category: "electronics",
    attributes: { battery: "40 hrs", bluetooth: "5.2", ANC: "Advanced" },
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60",
  },
];


export const Route = createFileRoute("/products/")({
  component: RouteComponent,
  validateSearch: (search) => {
    return {
      category: search.category || 'all',
      price: search.price || 'low-to-high',
      tags: search.tags || 'none'
    } 
  }
}); 




function RouteComponent() {

  const search = Route.useSearch()
  const navigate = Route.useNavigate();
  const [products, setProducts] = useState(MOCK_PRODUCTS);


  // const search = useSearch({ from: '/products/' }) as { category?: string }
  // const activeCategory = search.category || 'all'

  if(search.price === 'high to low') {
    products.sort((a, b) => b.price - a.price);
  } else {
    products.sort((a, b) => a.price - b.price);
  }
 
  const changeHandler = (e) => {
    const target = e.target;
    if(target.name === 'category') {
      navigate({search: (prev) => ({...prev, category: target.value})});
      const filterProducts = MOCK_PRODUCTS.filter((product) => target.value !== 'all' ? product.category === target.value: product);
      setProducts(filterProducts);
    } else if(target.name === 'price') {
      navigate({ search: (prev) => ({ ...prev, price: target.value }) });
    } else if(target.name === 'tags') {
      navigate({ search: (prev) => ({ ...prev, tags: target.value }) });
      const filterProducts = MOCK_PRODUCTS.filter(product => target.value !== 'all' ? product.attributes.hasOwnProperty(`${target.value}`): product);
      setProducts(filterProducts);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Explore Products
        </h1>

        <div className="flex flex-col md:flex-row gap-8">
          {/* --- SIDEBAR FILTERS --- */}
          <aside className="w-full md:w-64 shrink-0">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm sticky top-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Categories
              </h2>

              <div className="flex flex-wrap md:flex-col gap-2">
                {Object.entries(PRODUCT_FITLERS).map(([key, value]) => (
                  <div key={key} className="flex flex-col">
                    <label htmlFor={key}>{key}</label>
                    <select
                      className="border rounded p-1"
                      name={key}
                      onChange={changeHandler}
                      defaultValue={search[`${key}`]}
                    >
                      {value.map((val) => (
                        <option key={val} value={val}>
                          {val}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* --- PRODUCTS GRID LAYOUT --- */}
          <main className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              { products.length ?  products.map((product) => (
                /* PRODUCT CARD */
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
                >
                  {/* Image wrapper */}
                  <div className="aspect-square bg-gray-100 overflow-hidden relative">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-xs font-semibold px-2.5 py-1 rounded-full text-gray-700 uppercase tracking-wider">
                      {product.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="font-semibold text-gray-800 text-lg line-clamp-1 mb-1">
                      {product.title}
                    </h3>

                    <p className="text-xl font-bold text-gray-900 mb-4">
                      ${product.price}
                    </p>

                    {/* Dynamic Attributes Badges */}
                    <div className="mt-auto pt-4 border-t border-gray-100">
                      <div className="flex flex-wrap gap-1.5">
                        {Object.entries(product.attributes).map(
                          ([key, value]) => (
                            <span
                              key={key}
                              className="text-xs bg-gray-50 text-gray-600 px-2.5 py-1 rounded-md border border-gray-100"
                            >
                              <strong className="capitalize font-medium text-gray-400">
                                {key}:
                              </strong>{" "}
                              {value}
                            </span>
                          ),
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )): (
                <p>No products for this filter...</p>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

