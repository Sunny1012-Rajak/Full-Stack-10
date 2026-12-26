import { Link } from "react-router-dom";

const Header = () => {
    return (
        <>
            <div className="bg-blue-400 py-3 flex justify-between items-center">
                <link
                    to={"/"}
                    className="text-white text-2xl font-bold">
                    My Store
                </link>

                <div className="bg-white gap-4 flex">
                    <link to={"/Products"}>Products</link>
                    <link to={"/AddProduct"}>Add Products</link>
                </div>
            </div>
        </>
    )
}

export default Header;