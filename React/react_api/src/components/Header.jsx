import { Link } from "react-router-dom";

const Header = () => {
    return (
        <>
            <div className= " w-full bg-blue-400 py-3 flex justify-between items-center">
                <Link
                    to={"/"}
                    className="text-white text-2xl font-bold">
                    My Store
                </Link>

                <div className=" mr-7 gap-4 flex">
                    <Link to={"/Products"} className="gap-5 border-2 bg-white p-1  hover:bg-blue-900 hover:text-white">Products</Link>
                    <Link to={"/AddProduct"} className="gap-5 border-2 bg-white p-1 hover:bg-blue-900 hover:text-white">Add Products</Link>
                </div>
            </div>
        </>
    )
}

export default Header;