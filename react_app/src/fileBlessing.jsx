// on change is used primarily with form elements to handle changes in input fields.
//eg: <input>, <textarea>, <select> and <radio> etc.

import { useState } from 'react';

function OnChange() {
    const [name, setName] = useState('Guest');
    const [quantity, setQuantity] = useState(0);
    const [color, setColor] = useState('');
    const [comment, setComment] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('credit card');
    const [shipping, setShipping] = useState("Delivery");
    return (
        <section>
        <div>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <p>Name:{name}</p>
        </div>
        <div>
            <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
            />
            <p>Quantity:{quantity}</p>
        </div>
        <div>
            <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
            />
            <p>Color: {color}</p>
        </div>
        <div>
            <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder='Enter your delivery instructuions'
            />
            <p>Comment:{comment}</p>
        </div>
        <div>
            <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
            >
                <option value="Credit card">Credit Card</option>
                <option value="Debit card">Debit Card</option>
                <option value="UPI payment">UPI payment</option>
            </select>
            <p>Payment Method: {paymentMethod}</p>
        </div>
        <div>
            <label>
                <input 
                    type="radio"
                    value="Delivery"
                    checked={shipping === "Delivery"}
                    onChange={(e) => setShipping(e.target.value)}
                />
                Delivery
            </label>
            <br />
            <label>
                <input
                    type="radio"
                    value="Pickup"
                    checked={shipping === "Pickup"}
                    onChange={(e) => setShipping(e.target.value)}
                />
                Pickup
            </label>
            <p>Shipping Method: {shipping}</p>
        </div>
    </section>
    );
}
export default OnChange;