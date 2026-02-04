'use client'
import React, { useState } from 'react'

export default function Page() {
  const [cart, setCart] = useState<any[]>([])
  const [wishlist, setWishlist] = useState<number[]>([])

  const rooms = [
    { id: 1, name: 'Deluxe Room', price: 180 },
    { id: 2, name: 'Executive Suite', price: 280 },
    { id: 3, name: 'Presidential Suite', price: 450 },
    { id: 4, name: 'Family Room', price: 220 },
    { id: 5, name: 'Ocean View Room', price: 320 },
    { id: 6, name: 'Garden Room', price: 160 },
    { id: 7, name: 'Luxury Twin', price: 200 },
    { id: 8, name: 'Honeymoon Suite', price: 400 },
  ]

  const addToCart = (room: any) => {
    setCart([...cart, room])
  }

  const toggleWishlist = (id: number) => {
    wishlist.includes(id)
      ? setWishlist(wishlist.filter(w => w !== id))
      : setWishlist([...wishlist, id])
  }

  return (
    <main className="bg-[#f8f5f2] text-gray-800">

      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-serif text-[#8b6f4e]">Aurora Luxury Hotel</h1>
          <ul className="hidden md:flex gap-6 text-sm font-medium">
            {['Home','Rooms','Dining','Spa','Gallery','About','Reviews','Contact','Cart'].map(item => (
              <li key={item} className="hover:text-[#c2a27a] cursor-pointer">{item}</li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="relative">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"
          className="w-full h-[80vh] object-cover"
          alt="Luxury Hotel"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-center">
          <div className="text-white space-y-4">
            <h2 className="text-4xl md:text-6xl font-serif">Experience Timeless Luxury</h2>
            <p className="text-lg">Where elegance meets comfort</p>
            <button className="bg-[#c2a27a] text-white px-8 py-3 rounded-full hover:bg-[#a8895f]">
              Book Your Stay
            </button>
          </div>
        </div>
      </section>

      {/* ================= ROOM CATEGORIES ================= */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <h3 className="text-3xl font-serif text-center mb-10">Our Rooms</h3>
        <div className="grid md:grid-cols-5 gap-6">
          {['Deluxe','Suite','Family','Ocean View','Honeymoon'].map(title => (
            <div key={title} className="bg-white rounded-xl shadow hover:shadow-lg p-4 text-center">
              <img
                src="https://images.unsplash.com/photo-1501117716987-c8e1ecb210d0"
                className="rounded-lg mb-4 h-40 w-full object-cover"
              />
              <h4 className="font-medium">{title}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ROOMS GRID ================= */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-serif text-center mb-10">Available Rooms</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {rooms.map(room => (
              <div key={room.id} className="border rounded-xl p-4 hover:shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
                  className="rounded-lg h-40 w-full object-cover mb-4"
                />
                <h4 className="font-medium">{room.name}</h4>
                <p className="text-[#8b6f4e]">${room.price} / night</p>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => addToCart(room)}
                    className="flex-1 bg-[#c2a27a] text-white py-2 rounded-lg text-sm"
                  >
                    Add to Booking
                  </button>
                  <button
                    onClick={() => toggleWishlist(room.id)}
                    className="px-3 border rounded-lg"
                  >
                    {wishlist.includes(room.id) ? '♥' : '♡'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BOOKING FORM ================= */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <h3 className="text-3xl font-serif text-center mb-8">Book Your Stay</h3>
        <form className="grid md:grid-cols-2 gap-4 bg-white p-8 rounded-xl shadow">
          <input className="border p-3 rounded" placeholder="Full Name" />
          <input className="border p-3 rounded" placeholder="Phone Number" />
          <input className="border p-3 rounded" placeholder="Check-in Date" />
          <input className="border p-3 rounded" placeholder="Check-out Date" />
          <textarea className="border p-3 rounded md:col-span-2" placeholder="Special Requests"></textarea>
          <button className="md:col-span-2 bg-[#8b6f4e] text-white py-3 rounded-lg">
            Submit Booking Request
          </button>
        </form>
      </section>

      {/* ================= GALLERY & VIDEO ================= */}
      <section className="bg-white py-16">
        <h3 className="text-3xl font-serif text-center mb-8">Hotel Gallery</h3>
        <div className="grid md:grid-cols-3 gap-4 max-w-7xl mx-auto px-6">
          {[1,2,3,4,5,6].map(i => (
            <img
              key={i}
              src="https://images.unsplash.com/photo-1559599101-f09722fb4948"
              className="rounded-lg h-56 w-full object-cover"
            />
          ))}
        </div>

        <div className="max-w-4xl mx-auto mt-10 px-6">
          <iframe
            className="w-full h-64 rounded-xl"
            src="https://www.youtube.com/embed/Scxs7L0vhZ4"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      {/* ================= REVIEWS ================= */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <h3 className="text-3xl font-serif text-center mb-10">Guest Reviews</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[1,2,3].map(i => (
            <div key={i} className="bg-white p-6 rounded-xl shadow text-center">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                className="w-16 h-16 rounded-full mx-auto mb-4"
              />
              <p>★★★★★</p>
              <p className="text-sm mt-2">Exceptional service and stunning ambiance.</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CART ================= */}
      <section className="bg-[#f1ece6] py-16 px-6">
        <h3 className="text-3xl font-serif text-center mb-6">Booking Cart</h3>
        <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
          {cart.length === 0 && <p className="text-center">No rooms added yet.</p>}
          {cart.map((item, i) => (
            <div key={i} className="flex justify-between py-2">
              <span>{item.name}</span>
              <span>${item.price}</span>
            </div>
          ))}
          <button className="w-full mt-4 bg-[#c2a27a] text-white py-3 rounded-lg">
            Proceed to Checkout
          </button>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#8b6f4e] text-white py-8 text-center">
        <h4 className="font-serif text-xl">Aurora Luxury Hotel</h4>
        <p className="text-sm mt-2">© 2026 All Rights Reserved</p>
      </footer>

    </main>
  )
}
