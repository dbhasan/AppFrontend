import { Link, Outlet, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../config/axios";
import AuthCheck from "../component/auth/AuthCheck";
import { useGlobalContext } from "../context/useGlobalContext";
import { useQuery } from "@tanstack/react-query";
import { useCheckUserRight } from "../hooks/userRIghtCheck";
import logo from '../assets/images/erp.png';
import user from '../assets/images/user.jpg';
import { useTranslation } from "react-i18next";
import "../i18n"; // i18n setup import

const PrivateLayout = () => {
  const { logout, authUser, setUserRole } = useGlobalContext();
  AuthCheck();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;

  // ভাষা পরিবর্তন করার ফাংশন
  const { t, i18n } = useTranslation();
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("language", lang);
  };

  const toggleSidebar = () => { setSidebarOpen((prev) => !prev); };

  useCheckUserRight();
  const role = authUser?.role;
  const { data, isLoading, error } = useQuery({
    queryKey: ["role-rights-specific", role],
    queryFn: async () => {
      const { data } = await api.get(
        `/role-right/specific-role-right?role_id=${role}`
      );
      setUserRole(data.data);
      return data.data;
    },
    enabled: !!role,
  });


  useEffect(() => {
    if (sidebarOpen) {
      document.body.classList.add("toggle-sidebar");
    } else {
      document.body.classList.remove("toggle-sidebar");
    }
  }, [sidebarOpen]);

  const handelLogout = async () => {
    await api.post("/logout");
    logout();
  };




  return (
    <div>
      <header
        id="header"
        className="header fixed-top d-flex align-items-center"
      >
        <div className="d-flex align-items-center justify-content-between pe-2">
          <Link to="#" className="d-flex align-items-center link">
            <span className="d-block d-lg-none pe-2 fs-5 fw-bold">ERP</span>
            <img className="d-none d-lg-block" src={logo} style={{ maxWidth: '200px' }} alt="" />
          </Link>
          <i
            className="bi bi-grid-3x3-gap-fill toggle-sidebar-btn"
            onClick={toggleSidebar}
          ></i>
        </div>

        <nav className="header-nav menu-resposive">
          <ul className="d-flex align-items-center">

            {/* Products */}
            <li className="nav-item dropdown pe-1">
              <Link
                className="nav-link d-flex align-items-center nav-menu pe-0 link nav-font-size"
                to="#"
                data-bs-toggle="dropdown"
              >
                <span className="d-none d-md-block dropdown-toggle ps-2">
                  {t("Products")}
                </span>
              </Link>

              <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow mt-3 py-0">
                <li>
                  <Link className="dropdown-item link py-2" to="/ctegory">
                    <span>{t("Category")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/brand">
                    <span>{t("Brand")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/unit">
                    <span>{t("Unit")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/products">
                    <span>{t("Products")}</span>
                  </Link>
                </li>
              </ul>
            </li>

            {/* Purchase */}
            <li className="nav-item dropdown pe-1">
              <Link
                className="nav-link d-flex align-items-center nav-menu pe-0 link nav-font-size"
                to="#"
                data-bs-toggle="dropdown"
              >
                <span className="d-none d-md-block dropdown-toggle ps-2">
                  {t("Purchase")}
                </span>
              </Link>

              <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow mt-3 py-0">
                <li>
                  <Link className="dropdown-item link py-2" to="/supplier">
                    <span>{t("SupplierList")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/purchase">
                    <span>{t("Purchase")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/supplier-ledger">
                    <span>{t("SupplierLedger")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/purchase-return">
                    <span>{t("PurchaseReturn")}</span>
                  </Link>
                </li>
              </ul>
            </li>

            {/* Inventory */}
            <li className="nav-item dropdown pe-1">
              <Link
                className="nav-link d-flex align-items-center nav-menu pe-0 link nav-font-size"
                to="#"
                data-bs-toggle="dropdown"
              >
                <span className="d-none d-md-block dropdown-toggle ps-2">
                  {t("Inventory")}
                </span>
              </Link>

              <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow mt-3 py-0">
                <li>
                  <Link className="dropdown-item link py-2" to="/available-stock">
                    <span>{t("AvailableStock")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/production-stock">
                    <span>{t("Production")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/stock-adjustment">
                    <span>{t("StockAdjustment")}</span>
                  </Link>
                </li>
              </ul>
            </li>

            {/* Sales Order */}
            <li className="nav-item dropdown pe-1">
              <Link
                className="nav-link d-flex align-items-center nav-menu pe-0 link nav-font-size"
                to="#"
                data-bs-toggle="dropdown"
              >
                <span className="d-none d-md-block dropdown-toggle ps-2">
                  {t("SalesOrder")}
                </span>
              </Link>

              <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow mt-3 py-0">
                <li>
                  <Link className="dropdown-item link py-2" to="/customer">
                    <span>{t("CustomerList")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/sales-order">
                    <span>{t("SalesOrder")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/customer-ledger">
                    <span>{t("CustomerLedger")}</span>
                  </Link>
                </li>
              </ul>
            </li>

            {/* Accounts */}
            <li className="nav-item dropdown pe-1">
              <Link
                className="nav-link d-flex align-items-center nav-menu pe-0 link nav-font-size"
                to="#"
                data-bs-toggle="dropdown"
              >
                <span className="d-none d-md-block dropdown-toggle ps-2">
                  {t("Accounts")}
                </span>
              </Link>

              <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow mt-3 py-0">
                <li>
                  <Link className="dropdown-item link py-2" to="/raw-material">
                    <span>{t("RawMaterial")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/office-expense">
                    <span>{t("OfficeExpense")}</span>
                  </Link>
                </li>
              </ul>
            </li>

            {/* Report */}
            <li className="nav-item dropdown pe-1">
              <Link
                className="nav-link d-flex align-items-center nav-menu pe-0 link nav-font-size"
                to="#"
                data-bs-toggle="dropdown"
              >
                <span className="d-none d-md-block dropdown-toggle ps-2">
                  {t("Report")}
                </span>
              </Link>

              <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow mt-3 py-0">
                <li>
                  <Link className="dropdown-item link py-2" to="/purchase-report">
                    <span>{t("PurchaseReport")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/stock-report">
                    <span>{t("StockReport")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/sales-report">
                    <span>{t("SalesReport")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/raw-material-report">
                    <span>{t("RawMaterialReport")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/expense-report">
                    <span>{t("ExpenseReport")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/production-report">
                    <span>{t("ProductionReport")}</span>
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item link py-2" to="/adjustment-report">
                    <span>{t("AdjustmentReport")}</span>
                  </Link>
                </li>
              </ul>
            </li>

          </ul>
        </nav>


        <nav className="header-nav ms-auto">
          <ul className="d-flex align-items-center">
            <li className="nav-item dropdown">
              <Link
                className="nav-link nav-icon link"
                to="#"
                data-bs-toggle="dropdown"
              >
                <i className="bi bi-bell"></i>
                <span className="badge bg-primary badge-number">4</span>
              </Link>
              <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow notifications">
                <li className="dropdown-header">
                  You have 4 new notifications
                  <Link className="link" to="#">
                    <span className="badge rounded-pill bg-primary p-2 ms-2">
                      View all
                    </span>
                  </Link>
                </li>
              </ul>
            </li>

            <li className="nav-item dropdown">
              <Link
                className="nav-link nav-icon link"
                to="#"
                data-bs-toggle="dropdown"
              >
                <i className="bi bi-chat-left-text"></i>
                <span className="badge bg-success badge-number">3</span>
              </Link>

              <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow messages">
                <li className="dropdown-header">
                  You have 3 new messages
                  <Link className="link" to="#">
                    <span className="badge rounded-pill bg-primary p-2 ms-2">
                      View all
                    </span>
                  </Link>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>

                <li className="message-item">
                  <Link className="link" to="#">
                    <img
                      src="assets/img/messages-1.jpg"
                      alt=""
                      className="rounded-circle"
                    />
                    <div>
                      <h4>Maria Hudson</h4>
                      <p>
                        Velit asperiores et ducimus soluta repudiandae labore
                        officia est ut...
                      </p>
                      <p>4 hrs. ago</p>
                    </div>
                  </Link>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>

                <li className="message-item">
                  <Link className="link" to="#">
                    <img
                      src="assets/img/messages-2.jpg"
                      alt=""
                      className="rounded-circle"
                    />
                    <div>
                      <h4>Anna Nelson</h4>
                      <p>
                        Velit asperiores et ducimus soluta repudiandae labore
                        officia est ut...
                      </p>
                      <p>6 hrs. ago</p>
                    </div>
                  </Link>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>

                <li className="message-item">
                  <Link className="link" to="#">
                    <img
                      src="assets/img/messages-3.jpg"
                      alt=""
                      className="rounded-circle"
                    />
                    <div>
                      <h4>David Muldon</h4>
                      <p>
                        Velit asperiores et ducimus soluta repudiandae labore
                        officia est ut...
                      </p>
                      <p>8 hrs. ago</p>
                    </div>
                  </Link>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>

                <li className="dropdown-footer">
                  <Link className="link" to="#">
                    Show all messages
                  </Link>
                </li>
              </ul>
            </li>
            <li className="nav-item dropdown pe-3">
              <Link
                className="nav-link nav-profile d-flex align-items-center pe-0 link"
                to="#"
                data-bs-toggle="dropdown"
              >
                <img
                  src={user}
                  alt="Profile"
                  className="rounded-circle"
                />
                <span className="d-none d-md-block dropdown-toggle ps-2">
                </span>
              </Link>

              <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow profile">

                <li>
                  <Link
                    className="dropdown-item d-flex align-items-center link"
                    to="/password"
                  >
                    <i className="bi bi-person"></i>
                    <span>Password</span>
                  </Link>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>

                <li>
                  <Link
                    className="dropdown-item d-flex align-items-center link"
                    to=""
                  >
                    <i className="bi bi-gear"></i>
                    <button onClick={() => changeLanguage("en")}>English</button>
                    <button onClick={() => changeLanguage("bn")}>বাংলা</button>
                  </Link>

                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>

                <li>
                  <Link
                    className="dropdown-item d-flex align-items-center link"
                    to="#"
                  >
                    <i className="bi bi-question-circle"></i>
                    <span>Need Help?</span>
                  </Link>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>

                <li onClick={handelLogout}>
                  <Link
                    className="dropdown-item d-flex align-items-center link"
                    to="#"
                  >
                    <i className="bi bi-box-arrow-right"></i>
                    <span>{t("Logout")}</span>
                  </Link>
                </li>
              </ul>
            </li>
          </ul>
        </nav>
      </header>

      <aside id="sidebar" className="sidebar">
        <ul className="sidebar-nav" id="sidebar-nav">
          <li className="nav-item">
            <Link className="nav-link link" to="">
              <i className="bi bi-grid"></i>
              <span>{t("Dashboard")}</span>
            </Link>
          </li>

          

          <li className="nav-item">
            <Link
              className="nav-link collapsed link"
              data-bs-target="#Products-nav"
              data-bs-toggle="collapse"
              to="#"
            >
              <i className="bi bi-gift"></i>
              <span>{t("Products")}</span>
              <i className="bi bi-chevron-down ms-auto"></i>
            </Link>
            <ul
              id="Products-nav"
              className="nav-content collapse "
              data-bs-parent="#sidebar-nav"
            >
              <li>
                <Link className={`${currentPath == "/ctegory" ? "active-link" : ""} link`} to="/ctegory">
                  <i className="bi bi-circle"></i>
                  <span>{t("Category")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/brand" ? "active-link" : ""} link`} to="/brand">
                  <i className="bi bi-circle"></i>
                  <span>{t("Brand")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/unit" ? "active-link" : ""} link`} to="/unit">
                  <i className="bi bi-circle"></i>
                  <span>{t("Unit")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/products" ? "active-link" : ""} link`} to="/products">
                  <i className="bi bi-circle"></i>
                  <span>{t("Products")}</span>
                </Link>
              </li>
            </ul>
          </li>

          <li className="nav-item">
            <Link
              className="nav-link collapsed link"
              data-bs-target="#Purchase-nav"
              data-bs-toggle="collapse"
              to="#"
            >
              <i className="bi bi-cart4"></i>
              <span>{t("Purchase")}</span>
              <i className="bi bi-chevron-down ms-auto"></i>
            </Link>
            <ul
              id="Purchase-nav"
              className="nav-content collapse "
              data-bs-parent="#sidebar-nav"
            >
              <li>
                <Link className={`${currentPath == "/supplier" ? "active-link" : ""} link`} to="/supplier">
                  <i className="bi bi-circle"></i>
                  <span>{t("SupplierList")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/purchase" ? "active-link" : ""} link`} to="/purchase">
                  <i className="bi bi-circle"></i>
                  <span>{t("Purchase")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/supplier-ledger" ? "active-link" : ""} link`} to="/supplier-ledger">
                  <i className="bi bi-circle"></i>
                  <span>{t("SupplierLedger")}</span>
                </Link>
              </li>
            </ul>
          </li>

          <li className="nav-item">
            <Link
              className="nav-link collapsed link"
              data-bs-target="#Inventory-nav"
              data-bs-toggle="collapse"
              to="#"
            >
              <i className="bi bi-basket"></i>
              <span>{t("Inventory")}</span>
              <i className="bi bi-chevron-down ms-auto"></i>
            </Link>
            <ul
              id="Inventory-nav"
              className="nav-content collapse "
              data-bs-parent="#sidebar-nav"
            >
              <li>
                <Link className={`${currentPath == "/available-stock" ? "active-link" : ""} link`} to="/available-stock">
                  <i className="bi bi-circle"></i>
                  <span>{t("AvailableStock")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/production-stock" ? "active-link" : ""} link`} to="/production-stock">
                  <i className="bi bi-circle"></i>
                  <span>{t("Production")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/stock-adjustment" ? "active-link" : ""} link`} to="/stock-adjustment">
                  <i className="bi bi-circle"></i>
                  <span>{t("StockAdjustment")}</span>
                </Link>
              </li>
            </ul>
          </li>

          <li className="nav-item">
            <Link
              className="nav-link collapsed link"
              data-bs-target="#SalesOrder-nav"
              data-bs-toggle="collapse"
              to="#"
            >
              <i className="bi bi-cart-check"></i>
              <span>{t("SalesOrder")}</span>
              <i className="bi bi-chevron-down ms-auto"></i>
            </Link>
            <ul
              id="SalesOrder-nav"
              className="nav-content collapse "
              data-bs-parent="#sidebar-nav"
            >
              <li>
                <Link className={`${currentPath == "/customer" ? "active-link" : ""} link`} to="/customer">
                  <i className="bi bi-circle"></i>
                  <span>{t("CustomerList")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/sales-order" ? "active-link" : ""} link`} to="/sales-order">
                  <i className="bi bi-circle"></i>
                  <span>{t("SalesOrder")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/customer-ledger" ? "active-link" : ""} link`} to="/customer-ledger">
                  <i className="bi bi-circle"></i>
                  <span>{t("CustomerLedger")}</span>
                </Link>
              </li>
            </ul>
          </li>

          <li className="nav-item">
            <Link
              className="nav-link collapsed link"
              data-bs-target="#Accounts-nav"
              data-bs-toggle="collapse"
              to="#"
            >
              <i className="bi bi-bank"></i>
              <span>{t("Accounts")}</span>
              <i className="bi bi-chevron-down ms-auto"></i>
            </Link>
            <ul
              id="Accounts-nav"
              className="nav-content collapse "
              data-bs-parent="#sidebar-nav"
            >
              <li>
                <Link className={`${currentPath == "/raw-material" ? "active-link" : ""} link`} to="/raw-material">
                  <i className="bi bi-circle"></i>
                  <span>{t("RawMaterial")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/office-expense" ? "active-link" : ""} link`} to="/office-expense">
                  <i className="bi bi-circle"></i>
                  <span>{t("OfficeExpense")}</span>
                </Link>
              </li>
            </ul>
          </li>

          <li className="nav-item">
            <Link
              className="nav-link collapsed link"
              data-bs-target="#Report-nav"
              data-bs-toggle="collapse"
              to="#"
            >
              <i className="bi bi-bar-chart"></i>
              <span>{t("Report")}</span>
              <i className="bi bi-chevron-down ms-auto"></i>
            </Link>
            <ul
              id="Report-nav"
              className="nav-content collapse "
              data-bs-parent="#sidebar-nav"
            >
              <li>
                <Link className={`${currentPath == "/purchase-report" ? "active-link" : ""} link`} to="/purchase-report">
                  <i className="bi bi-circle"></i>
                  <span>{t("PurchaseReport")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/stock-report" ? "active-link" : ""} link`} to="/stock-report">
                  <i className="bi bi-circle"></i>
                  <span>{t("StockReport")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/sales-report" ? "active-link" : ""} link`} to="/sales-report">
                  <i className="bi bi-circle"></i>
                  <span>{t("SalesReport")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/raw-material-report" ? "active-link" : ""} link`} to="/raw-material-report">
                  <i className="bi bi-circle"></i>
                  <span>{t("RawMaterialReport")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/sales-report" ? "active-link" : ""} link`} to="/expense-report">
                  <i className="bi bi-circle"></i>
                  <span>{t("ExpenseReport")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/production-report" ? "active-link" : ""} link`} to="/production-report">
                  <i className="bi bi-circle"></i>
                  <span>{t("ProductionReport")}</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/adjustment-report" ? "active-link" : ""} link`} to="/adjustment-report">
                  <i className="bi bi-circle"></i>
                  <span>{t("AdjustmentReport")}</span>
                </Link>
              </li>
            </ul>
          </li>

          <li className="nav-item">
            <Link
              className="nav-link collapsed link"
              data-bs-target="#Settings-nav"
              data-bs-toggle="collapse"
              to="#"
            >
              <i className="bi bi-gear"></i>
              <span>{t("Settings")}</span>
              <i className="bi bi-chevron-down ms-auto"></i>
            </Link>

            <ul
              id="Settings-nav"
              className="nav-content collapse"
              data-bs-parent="#sidebar-nav"
            >
              <li>
                <Link
                  className={`${currentPath == "/payment-method" ? "active-link" : ""} link`}
                  to="/payment-method"
                >
                  <i className="bi bi-circle"></i>
                  <span>{t("PaymentMethod")}</span>
                </Link>
              </li>

              <li>
                <Link
                  className={`${currentPath == "/configuration" ? "active-link" : ""} link`}
                  to="/configuration"
                >
                  <i className="bi bi-circle"></i>
                  <span>{t("Configuration")}</span>
                </Link>
              </li>

              <li>
                <Link
                  className={`${currentPath == "/profile" ? "active-link" : ""} link`}
                  to="/profile"
                >
                  <i className="bi bi-circle"></i>
                  <span>{t("ProfileInformation")}</span>
                </Link>
              </li>
            </ul>
          </li>

          <li className="nav-item">
            <Link
              className="nav-link collapsed link"
              data-bs-target="#Users-nav"
              data-bs-toggle="collapse"
              to="#"
            >
              <i className="bi bi-database-lock"></i>
              <span>{t("RoleSetting")}</span>
              <i className="bi bi-chevron-down ms-auto"></i>
            </Link>

            <ul
              id="Users-nav"
              className="nav-content collapse"
              data-bs-parent="#sidebar-nav"
            >
              <li>
                <Link
                  className={`${currentPath == "/role" ? "active-link" : ""} link`}
                  to="role"
                >
                  <i className="bi bi-circle"></i>
                  <span>{t("Role")}</span>
                </Link>
              </li>

              <li>
                <Link
                  className={`${currentPath == "/right" ? "active-link" : ""} link`}
                  to="right"
                >
                  <i className="bi bi-circle"></i>
                  <span>{t("Rights")}</span>
                </Link>
              </li>

              <li>
                <Link
                  className={`${currentPath == "/role-right" ? "active-link" : ""} link`}
                  to="role-right"
                >
                  <i className="bi bi-circle"></i>
                  <span>{t("RoleRight")}</span>
                </Link>
              </li>
            </ul>
          </li>

          <li className="nav-item">
            <Link
              className={`${currentPath == "/users" ? "active-link" : ""} nav-link collapsed link`}
              to="/users"
            >
              <i className="bi bi-person"></i>
              <span>{t("Users")}</span>
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className={`${currentPath == "/password" ? "active-link" : ""} nav-link collapsed link`}
              to="/password"
            >
              <i className="bi bi-database-lock"></i>
              <span>{t("Password")}</span>
            </Link>
          </li>

          <li className="nav-item" onClick={handelLogout}>
            <Link className="nav-link collapsed link" to="">
              <i className="bi bi-box-arrow-in-right"></i>
              <span>{t("Logout")}...</span>
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className="nav-link collapsed link"
              data-bs-target="#Property-nav"
              data-bs-toggle="collapse"
              to="#"
            >
              <i className="bi bi-buildings"></i>
              <span>Property</span>
              <i className="bi bi-chevron-down ms-auto"></i>
            </Link>
            <ul
              id="Property-nav"
              className="nav-content collapse "
              data-bs-parent="#sidebar-nav"
            >
              <li>
                <Link className={`${currentPath == "/chamber" ? "active-link" : ""} link`} to="/chamber">
                  <i className="bi bi-circle"></i>
                  <span>Chamber</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/floor" ? "active-link" : ""} link`} to="/floor">
                  <i className="bi bi-circle"></i>
                  <span>Floor</span>
                </Link>
              </li>
              <li>
                <Link className={`${currentPath == "/block" ? "active-link" : ""} link`} to="/block">
                  <i className="bi bi-circle"></i>
                  <span>Pocket</span>
                </Link>
              </li>
            </ul>
          </li>
        </ul>
      </aside>
      <div className="main" id="main">
        <Outlet />
      </div>
      <footer id="footer" className="footer">
        <div className="copyright">
          &copy; Copyright{" "}
          <strong>
            <span>Sales Management</span>
          </strong>
          . All Rights Reserved
        </div>
        <div className="credits">
          Development by{" "}
          <Link className="link" to="https://softqry.com/">
            softqry.com
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default PrivateLayout;
