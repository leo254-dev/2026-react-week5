import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

let API_BASE;
let API_PATH;
const {VITE_BASE_URL, VITE_API_PATH} = import.meta.env;
API_BASE = VITE_BASE_URL;
API_PATH = VITE_API_PATH;

function Products() {
  const navigate = useNavigate();

  
  const [products, setProducts] = useState([]);
  const handleViewMore = (id) => {
      navigate(`/product/${id}`);
  };
  useEffect(() => {
    const getProducts = async()=>{
      try {
        const res = await axios.get(`${API_BASE}/api/${API_PATH}/products`);
        setProducts(res.data.products);
      } catch  {
        Swal.fire({
          icon: "error",
          timer: 2000,
          title: "取得產品資料失敗"
        });;
      }
    }
    getProducts();
  }, []);
  
  return(
    <div className="container mt-4">
      <div className="row">
        {products.map((product) => (
          <div className="col-md-4 mb-3" key={product.id}>
            <div className="card">
              <img src={product.imageUrl} className="card-img-top" alt={product.title}/>
              <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text">{product.description}</p>
                <p className="card-text">
                  <strong>價格:</strong> {product.price} 元
                </p>
                <p className="card-text">
                  <small className="text-muted">單位: {product.unit}</small>
                </p>
                <button className="btn btn-primary" onClick={() => handleViewMore(product.id)}>查看更多</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    )
  }
export default Products;