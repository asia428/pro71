import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 bg-black/80 fixed top-0 left-0 w-full z-20 shadow-md">
        <h1 className="text-2xl font-extrabold text-orange-500">FoodieHub</h1>
        <nav className="hidden md:flex space-x-6 font-medium">
          <Link href="/" className="hover:text-orange-400">Home</Link>
          <Link href="/menu" className="hover:text-orange-400">Menu</Link>
          <Link href="/about" className="hover:text-orange-400">About</Link>
          <Link href="/contact" className="hover:text-orange-400">Contact</Link>
        </nav>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition">
          Reserve Table
        </button>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center">
        <img
          src="https://images.unsplash.com/photo-1551218808-94e220e084d2"
          alt="Restaurant Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 space-y-6 px-4">
          <h2 className="text-5xl md:text-6xl font-extrabold">
            Taste The <span className="text-orange-500">Difference</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto text-gray-300">
            Welcome to FoodieHub — where flavors meet elegance. Enjoy fresh, delicious meals crafted by expert chefs.
          </p>
          <button className="px-6 py-3 bg-orange-500 text-white font-bold rounded-lg hover:bg-orange-600 transition">
            Explore Menu
          </button>
        </div>
      </section>

      {/* Menu Highlights */}
      <section className="px-8 py-20 bg-black">
        <h3 className="text-3xl font-bold mb-10 text-center text-orange-500">Chef’s Specials</h3>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          
          {/* Dish 1 */}
          <div className="bg-gray-900 rounded-xl overflow-hidden hover:scale-105 transition shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092" 
              alt="Steak" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-3">
              <h4 className="text-xl font-bold">Grilled Steak</h4>
              <p className="text-gray-300">Juicy steak grilled to perfection with herbs & spices.</p>
              <button className="text-orange-400 font-semibold hover:underline">Order Now →</button>
            </div>
          </div>

          {/* Dish 2 */}
          <div className="bg-gray-900 rounded-xl overflow-hidden hover:scale-105 transition shadow-lg">
            <img 
              src="pizza.jpg" 
              alt="Pasta" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-3">
              <h4 className="text-xl font-bold">Italian Pasta</h4>
              <p className="text-gray-300">Authentic pasta tossed in rich and creamy sauces.</p>
              <button className="text-orange-400 font-semibold hover:underline">Order Now →</button>
            </div>
          </div>

          {/* Dish 3 */}
          <div className="bg-gray-900 rounded-xl overflow-hidden hover:scale-105 transition shadow-lg">
            <img 
              src="cake.jfif" 
              alt="Dessert" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-3">
              <h4 className="text-xl font-bold">Chocolate Dessert</h4>
              <p className="text-gray-300">Decadent chocolate treat that melts in your mouth.</p>
              <button className="text-orange-400 font-semibold hover:underline">Order Now →</button>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
