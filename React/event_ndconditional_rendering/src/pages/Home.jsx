import Products from "../components/Products";

function Home() {

  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 55000,
      description: "High performance laptop",
      image: "src\\assets\\laptoppic.jpg"
    },
    {
      id: 2,
      name: "Mobile",
      price: 25000,
      description: "Latest smartphone",
      image: "src\\assets\\oneplus.jpg"
    },
    // {
    //   id: 3,
    //   name: "Headphones",
    //   price: 2000,
    //   description: "Wireless headphones",
    //   image: "src\\assets\\headphones.jpg"
    // },
    // {
    //   id:4,
    //   name:"smartwatch",
    //   price:5000,
    //   description:"Smartwatch with fitness tracking",
    //   image:"src\\assets\\smartwatch.jpg"
    // }
  ];


  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-center mb-3 bg-blue-500 text-white p-4 rounded-lg">
        Our Products
      </h1>
      <div className="font-bold flex justify-between gap-4 bg-blue-200 text-zinc-700">
        <nav className="flex py-6 justify-items-end gap-x-56">
          <p>About</p>
          <p>Home</p>
          <p>Login</p>
          <select name="more" id="more">
            <option value="">products</option>
            <option value="1">filters</option>
            <option value="2">notification</option>
            <option value="3">24x7 customer care</option>
          </select>
          </nav>
      </div>

      <div className="flex justify-center gap-8">

        {products.map((item) => (
          <Products
            key={item.id}
            name={item.name}
            price={item.price}
            description={item.description}
            image={item.image}
          />
        ))}

      </div>

    </div>
  );
}

export default Home;