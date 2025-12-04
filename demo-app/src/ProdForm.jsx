import { useState } from 'react'
import { builtInProducts } from './Data'
import './ProdForm.css'
import { useNavigate } from 'react-router-dom';

export default function ProdForm() {
    const [product, setProduct] = useState(builtInProducts);

    const [prodData, setProdData] = useState({
        Name: '',
        Desc: '',
        MRP: '',
        Photo: ''
    });

    const navigation=useNavigate();

    const handleChange = (e) => {
        setProdData({
            ...prodData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        let newProduct = {
            id: product.length + 1,
            Name: prodData.Name,
            Desc: prodData.Desc,
            MRP: prodData.MRP,
            Photo: prodData.Photo
        };
        

        setProduct([...product, newProduct]);

        setProdData({
            Name: '',
            Desc: '',
            MRP: '',
            Photo: ''
        });

        navigation('/Home', {
                    state: {
                        photo: newProduct.Photo,
                        name: newProduct.Name,
                        desc: newProduct.Desc,
                        mrp: newProduct.MRP
                    }
                    });

  

        
    };

    return (
    <>
        <div className="container mt-4">
            <form onSubmit={handleSubmit    } className="p-4 shadow rounded bg-light">

                <h3 className="mb-3">Add New Product</h3>

                <div className="mb-3">
                    <label className="form-label">Product Name</label>
                    <input 
                        type="text"
                        name="Name"
                        placeholder="Product Name"
                        className="form-control"
                        value={prodData.Name}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Description</label>
                    <input
                        type="text"
                        name="Desc"
                        placeholder="Description"
                        className="form-control"
                        value={prodData.Desc}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Price (MRP)</label>
                    <input
                        type="number"
                        name="MRP"
                        placeholder="Price"
                        className="form-control"
                        value={prodData.MRP}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Image URL</label>
                    <input
                        type="text"
                        name="Photo"
                        placeholder="Image URL"
                        className="form-control"
                        value={prodData.Photo}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                    Add Product
                </button>
            </form>
        </div>

        <h2>Flipkart Style Products</h2>

            <div className="product-grid">
                {product.map((p) => (
                    <div className="card" key={p.id}>
                        <img src={p.Photo} alt="" />
                        <h3>{p.Name}</h3>
                        <p>{p.Desc}</p>
                        <h4>₹{p.MRP}</h4>
                    </div>
                ))}
            </div>
    </>
);

}
