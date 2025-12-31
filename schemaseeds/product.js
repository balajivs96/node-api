const Product = require("../../../models/productModel");

const seedProducts = async () => {
  const count = await Product.countDocuments();
  if (count === 0) {
    const products = [
      {
        title: "Apple iPhone 15",
        price: 1200,
        stock: 50,
        image:
          "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg",
        description: "Latest iPhone with improved camera.",
      },
      {
        title: "Samsung Galaxy S24",
        price: 1000,
        stock: 30,
        image:
          "https://images.pexels.com/photos/840412/pexels-photo-840412.jpeg",
        description: "High-end Android phone.",
      },
      {
        title: "MacBook Pro 16",
        price: 2500,
        stock: 10,
        image: "https://images.pexels.com/photos/18105/pexels-photo.jpg",
        description: "Powerful laptop for professionals.",
      },
      {
        title: "Apple AirPods Pro",
        price: 250,
        stock: 100,
        image:
          "https://images.pexels.com/photos/373945/pexels-photo-373945.jpeg",
        description: "Wireless noise-cancelling earbuds.",
      },
      {
        title: "Apple iPad Pro",
        price: 1100,
        stock: 20,
        image:
          "https://images.pexels.com/photos/5082571/pexels-photo-5082571.jpeg",
        description: "Fast tablet for work and play.",
      },
      {
        title: "Sony WH‑1000XM5 Headphones",
        price: 350,
        stock: 40,
        image:
          "https://images.pexels.com/photos/3394665/pexels-photo-3394665.jpeg",
        description: "Premium wireless headphones.",
      },
      {
        title: "Dell XPS 13 Laptop",
        price: 1500,
        stock: 15,
        image: "https://images.pexels.com/photos/18105/pexels-photo.jpg",
        description: "Compact and powerful laptop.",
      },
      {
        title: "Google Pixel 8",
        price: 900,
        stock: 25,
        image:
          "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg",
        description: "Google’s latest smartphone.",
      },
      {
        title: "Sony PlayStation 5",
        price: 500,
        stock: 60,
        image:
          "https://images.pexels.com/photos/3945650/pexels-photo-3945650.jpeg",
        description: "Next-gen gaming console.",
      },
      {
        title: "Xbox Series X",
        price: 500,
        stock: 55,
        image:
          "https://images.pexels.com/photos/4425743/pexels-photo-4425743.jpeg",
        description: "High-performance gaming console.",
      },
    ];

    await Product.insertMany(products);
    console.log("Products seeded with valid image URLs ✅");
  } else {
    console.log("Products collection already has data, skipping seed");
  }
};

module.exports = seedProducts;
