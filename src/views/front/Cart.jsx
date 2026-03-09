import axios from "axios";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";

let API_BASE;
let API_PATH;
const {VITE_BASE_URL, VITE_API_PATH} = import.meta.env;
API_BASE = VITE_BASE_URL;
API_PATH = VITE_API_PATH;

const Cart = () => {
  const [cart, setCart] = useState([]);

  const getCart = async () => {
    try {
      const url = `${API_BASE}/api/${API_PATH}/cart`;
      const res = await axios.get(url);
      setCart(res.data.data);
    } catch (error) {
      console.log(error.response.data);
    }
  };

  const deleteCart = async (id) => {
    try {
      const url = `${API_BASE}/api/${API_PATH}/cart/${id}`;
      const res = await axios.delete(url);
      Swal.fire({
        timer: 2000,
        title: `該品項${res.data.message}`
      });
      getCart();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: `${error.response.data}`,
      });
    }
  };

  const deleteCartAll = async () => {
    try {
      const url = `${API_BASE}/api/${API_PATH}/carts`;
      const res = await axios.delete(url);
      Swal.fire({
        timer: 2000,
        title: `全品項${res.data.message}`
      });
      getCart();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: `${error.response.data}`,
      });
    }
  };

  const updateCart = async (id, qty = 1) => {
    try {
      const url = `${API_BASE}/api/${API_PATH}/cart/${id}`;

      const data = {
        product_id: id,
        qty,
      };
      const res = await axios.put(url, { data });
      Swal.fire({
        timer: 2000,
        title: res.data.message
      });
      getCart();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: `${error.response.data}`,
      });
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      getCart();
    }, 0);

    return () => {
      clearTimeout(timer); 
    };

  }, []);

  return (
    <div className="container mt-4">
      <div className="text-end">
        {cart?.carts?.length > 0 && (
          <button className="btn btn-outline-danger" type="button" onClick={deleteCartAll}>
            清空購物車
          </button>
        )}
      </div>
      <table className="table align-middle">
        <thead>
          <tr>
            <th></th>
            <th>品名</th>
            <th>數量/單位</th>
            <th>單價</th>
          </tr>
        </thead>
        <tbody>
          {cart?.carts &&
            cart?.carts.map((item) => (
              <tr key={item.id}>
                <td>
                  <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => deleteCart(item.id)}>
                    <i className="bi bi-x" /> 刪除
                  </button>
                </td>
                <td>{item.product.title}</td>
                <td>
                  <div className="input-group input-group-sm">
                    <input type="number" className="form-control" min="1" defaultValue={item.qty} key={item.qty} onChange={(e) => updateCart(item.id, Number(e.target.value))} />
                    <div className="input-group-text">/{item.product.unit}</div>
                  </div>
                </td>
                <td className="text-end">
                  {item.final_total !== item.total && <small className="text-success">折扣價：</small>}
                  {item.final_total}
                </td>
              </tr>
            ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="3" className="text-end">
              總計
            </td>
            <td className="text-end">{cart?.total}</td>
          </tr>
          {cart?.final_total !== cart?.total ? (
            <tr>
              <td colSpan="3" className="text-end text-success">
                折扣價
              </td>
              <td className="text-end text-success">{cart?.final_total}</td>
            </tr>
          ) : (
            ""
          )}
        </tfoot>
      </table>
    </div>
  );
};

export default Cart;