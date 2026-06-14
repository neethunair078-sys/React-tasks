import { useParams, useNavigate } from "react-router-dom";

export default function ProductDetails() {
  const { product_id } = useParams();
  const navigate = useNavigate()
  const products = [
    {
      product_id: 1,
      name: "iPhone 17e",
      price: 67000,
      description:
        "Apple iPhone 17e 256 GB: 15.40 cm (6.1″) Super Retina XDR Display, A19 Chip, All-Day Battery Life, 48MP Fusion Camera, 256GB Starting Storage; Black",
    },
    {
      product_id: 2,
      name: "Timex",
      price: 5000,
      description:
        "TIMEX Classics Analog Watch for Unisex with Round Dial & Water Resistant Unisex Wrist Watches",
    },
  ];


  const product = products.find((item) => item.product_id === Number(product_id))

  

  return (
    <>

        <button style={{backgroundColor: '#82c3f4', border: "1px solid #82c3f4", padding: "5px 10px", borderRadius: "6px", cursor: "pointer"}} onClick={() => navigate(-1)}>
        ← Go Back
      </button>
        <div>
            <h2>{product.name}</h2>
            <p>Price: ₹{product.price}</p>
            <p>{product.description}</p>
        </div>


    </>  
  )
}
