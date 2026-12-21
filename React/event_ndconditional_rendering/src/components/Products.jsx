const Products = (props) => {
  // function Addtocard() {
  //   props.selectproduct(props.pdtName);
  // }
  return (
    <>
       <div className="bg-white rounded-xl shadow-lg p-4 w-72">

            <img
                src={props.image}
                alt={props.name}
                className="w-full h-48 rounded-lg"
            />

            <h2 className="text-xl font-bold mt-3">
                {props.name}
            </h2>

            <p className="text-gray-500 mt-2">
                {props.description}
            </p>

            <h3 className="text-2xl font-bold text-green-600 mt-3">
                ₹{props.price}
            </h3>

            <button className="bg-blue-600 text-white w-full p-2 rounded-lg mt-4 hover:bg-blue-800">
                Add to Cart
            </button>

        </div>
    </>
  );
};

export default Products;