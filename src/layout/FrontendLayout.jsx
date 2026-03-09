import { Outlet, NavLink } from "react-router-dom";

const FrontendLayout = () => {
  const getNavLinkClass = ({ isActive }) => 
    `nav-link ${isActive ? 'active fw-bold' : ''}`;
  return (
    <>
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <NavLink className={getNavLinkClass} to="/">首頁</NavLink>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className={getNavLinkClass} to="/product">
                產品頁面
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={getNavLinkClass} to="/cart">
                購物車頁面
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
      <main>
        <Outlet />
      </main>
      <footer className="mt-5 text-center">
        <p>© 2025 我的網站</p>
      </footer>
    </>
  );
};

export default FrontendLayout;