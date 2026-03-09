import axios from "axios";
import { useParams } from "react-router";
import { useEffect, useState } from "react";
import Swal from 'sweetalert2'

let API_BASE;
let API_PATH;
const {VITE_BASE_URL, VITE_API_PATH} = import.meta.env;
API_BASE = VITE_BASE_URL;
API_PATH = VITE_API_PATH;

const SingleProduct = () => {
  const [product, setProduct] = useState([]);
  const [qtySelect, setQtySelect] = useState(1);
  const {id} = useParams();
  useEffect(() => {
    const getProduct = async()=>{
      try {
        const res = await axios.get(`${API_BASE}/api/${API_PATH}/product/${id}`);
        setProduct(res.data.product);
        
      } catch  {
        Swal.fire({
          icon: "error",
          timer: 2000,
          title: "取得產品資料失敗"
        });;
      }
    }
    getProduct();
  }, [id]);
  const addToCart = async (id, qty = 1) => {
    try {
      const data = {
        product_id: id,
        qty,
      };
      
      const res = await axios.post(`${API_BASE}/api/${API_PATH}/cart`, { data });
      Swal.fire({
        timer: 2000,
        title: res.data.message
      });
      console.log(res.data);
    } catch  {
      Swal.fire({
        icon: "error",
        timer: 2000,
        title: "加入購物車失敗"
      });;
    }
  };

  return (
   <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img className="img-fluid" src={product.imageUrl} alt={product.title} />
        </div>
        <div className="col-6">
          <div className="d-flex align-items-center gap-2">
            <h2>{product.title}</h2>
            <span className="badge text-bg-success">{product.category}</span>
          </div>
          <p className="mb-3">{product.description}</p>
          <p className="mb-3">{product.content}</p>
          <h5 className="mb-3">NT$ {product.price}元</h5>
          <div className="input-group align-items-center w-75">
            <select value={qtySelect} onChange={(e) => setQtySelect(e.target.value)} id="qtySelect" className="form-select">
              {Array.from({ length: 10 }).map((_, index) => (
                <option key={index} value={index + 1}>
                  {index + 1}
                </option>
              ))}
            </select>
            <button type="button" className="btn btn-primary d-flex align-items-center" onClick={() => addToCart(product.id,Number(qtySelect))}>加入購物車
            </button>
          </div>
        </div>
      </div>
    </div>
  )
};

export default SingleProduct;