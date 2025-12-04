import { useState, useEffect, useRef } from "react";
import Style1 from "./HomeProduct.module.css";
import { builtInProducts } from "../../../ShopApp/src/ProdData";
import { useLocation } from "react-router-dom";

export default function HomeProduct() {

    const location = useLocation();

    // Load old products or built-in
    const [currData, setData] = useState(() => {
        const saved = localStorage.getItem("products");
        return saved ? JSON.parse(saved) : builtInProducts;
    });

    // Save to localStorage
    useEffect(() => {
        localStorage.setItem("products", JSON.stringify(currData));
    }, [currData]);

    // 🚨 Prevent double-add from Strict Mode
    const addedRef = useRef(false);

    useEffect(() => {
        if (!location.state) return;

        if (addedRef.current) return;  // <-- block second call
        addedRef.current = true;

        const { photo, name, desc, mrp } = location.state;

        setData(prev => [
            ...prev,
            {
                id: prev.length + 1,
                Photo: photo,
                Name: name,
                Desc: desc,
                MRP: mrp
            }
        ]);

        window.history.replaceState({}, document.title);

    }, [location.state]);

    return (
        <div className={Style1.main}>
            <div className={Style1.header}>
                <h2>Product List</h2>
            </div>

            <div className={Style1.products}>
                {currData.map((p) => (
                    <div className={Style1.card} key={p.id}>
                        <img src={p.Photo} alt={p.Name} />
                        <h3>{p.Name}</h3>
                        <p>{p.Desc}</p>
                        <h4>₹{p.MRP}</h4>
                        <div className={Style1.control}>
                            <button className={Style1.button}>Buy Now</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
