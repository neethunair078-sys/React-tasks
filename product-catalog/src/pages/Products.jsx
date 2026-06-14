import {useNavigate, Link} from 'react-router-dom'
import { MdOpenInNew } from "react-icons/md";
import "../css/style.css"

export default function Products() {
    const navigate = useNavigate()
    const products = [
        {product_id: 1, name: "iPhone 17e", price: 67000, description: "Apple iPhone 17e 256 GB: 15.40 cm (6.1″) Super Retina XDR Display, A19 Chip, All-Day Battery Life, 48MP Fusion Camera, 256GB Starting Storage; Black"},
        {product_id: 2, name: "Timex", price: 5000, description: "TIMEX Classics Analog Watch for Unisex with Round Dial & Water Resistant Unisex Wrist Watches"}
    ]
    return (
        <>
            <h2>Product Lists</h2>
            <div >
                {products.map((item) => (
                    <div className='product-lists' key={item.product_id}>
                        <Link to={`/product-details/${item.product_id}`}>{item.name} <MdOpenInNew /></Link> 
                    </div>
                ))}
            </div>
        </>
    )
}