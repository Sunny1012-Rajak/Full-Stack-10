import { useEffect, useState } from "react";
import api from "../config/Axiosconfig";
import { AiOutlineLoading } from "react-icons/ai";
import { VscErrorCompact } from "react-icons/vsc";
import { TfiFaceSad } from "react-icons/tfi";

const Products = () => {
    const [Products, setProducts] = useState([]);

    const [loading, setloading] = useState(false);
    const [error, seterror] = useState(null);

    const fetchProducts = async () => {
        setloading(true);
        try {
            const res = await api.get("/Products");
            setProducts(res.data);

        } catch (error) {
            seterror(error.message);
        }
        finally {
            setloading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <>
            {loading ? (
                <div className="w-full h-[90vh] flex justify-center items-center">
                    <div className="text-6xl">
                        <AiOutlineLoading className="animate-spin text-blue-500" />
                    </div>
                </div>
            ) : error ? (
                <div className="w-full h-[90vh] flex justify-center items-center">
                    <div className="flex flex-col gap-4 items-center justify-center">
                        <VscErrorCompact className=" text-red-500 text-6xl" />
                        {error}
                    </div>
                </div>
            ) : Products.length >= 0 ?
                (
                    <div className="w-full h-[90vh] grid grid-cols-3 gap-5">
                        {Products.map((item, idx) => (
                            <div key={idx} className="border rounded shadow p-3">
                                {item.title}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="w-full h-[90vh] flex justify-center items-center">
                        <div className="flex flex-col gap-4 items-center justify-center">
                            <TfiFaceSad className=" text-red-500 text-6xl" />
                            {" item  not Found"}
                        </div>
                    </div>
                )
            }
        </>
    )
}

export default Products