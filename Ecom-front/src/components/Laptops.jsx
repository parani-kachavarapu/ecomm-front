import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./products.css";

const Laptops = () => {
    const navigate = useNavigate();
    const [laptops, setLaptops] = useState([]);

    const get_laptops = async () => {
        const { data } = await axios.get("http://localhost:8000/laptops");
        setLaptops(data);
    };

    useEffect(() => {
        get_laptops();
    }, []);

    const details_product = (product) => {
        navigate("/detailed", { state: product });
    };

    return (
        <div className="products-container">
            {laptops.map((laptop, index) => (
                <div
                    className="product-card"
                    onClick={() => details_product(laptop)}
                    key={index}
                >
                    <img src={laptop.pimage} alt={laptop.pname} />
                    <h2>{laptop.pname}</h2>
                    <h3>₹{laptop.pcost}</h3>
                </div>
            ))}
        </div>
    );
};

export default Laptops;



