import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../../config/axios";
import axios from "axios";
import toast from "react-hot-toast";
import { Col, Form, Row, Spinner } from "react-bootstrap";
import logo from '../../assets/images/logo.png';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // axios.get("http://localhost:8000/sanctum/csrf-cookie");
      const response = await api.post("/login", { email, password });
      if (response.data.status === 1) {
        toast.success(response.data.message);
        localStorage.setItem("authenticated", "true");
        localStorage.setItem("user", JSON.stringify(response.data.user));
        navigate("/");
        setError("");
      }else{
        toast.error(response.data.message);
        setError(response.data.message)
      }
    } catch (err) {
      setError("Invalid credentials");
      localStorage.removeItem("authenticated");
    }
  };
  return (
    <div>
      <main>
        <div className="container">
          <section
            className="section register min-vh-100 d-flex flex-column align-items-center justify-content-center py-4">
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-lg-4 col-md-6 d-flex flex-column align-items-center justify-content-center">
                  <div className="card mb-3 border-0">
                    <div className="card-body">
                      <div className="d-flex justify-content-center">
                        <Link to="#" className="d-flex align-items-center w-auto">
                          <img src={logo} className="img-fluid" style={{ maxWidth: '300px' }} alt="logo" />
                        </Link>
                      </div>
                      <div className="pb-2">
                        <h5 className="card-title text-center pb-2 fs-4">Login</h5>
                      </div>
                      <Form onSubmit={handleLogin}>
                        <Row className="g-4">
                          <Col md={12}>
                            <label className="form-label">Email</label>
                            <input className="form-control"
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              required
                            />
                          </Col>
                          <Col md={12}>
                            <label className="form-label">Password</label>
                            <input className="form-control"
                              type="password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              required
                            />
                          </Col>
                          {error && (
                            <Col md={12}>
                              <div className="alert alert-danger text-center">
                                {error}
                              </div>
                            </Col>
                          )}
                          <Col md={12} className="text-end">
                            <Link to="#" className="text-end">Forgot password</Link>
                          </Col>
                          <Col md={12}>
                            <button className="btn btn-primary w-100 mb-4" type="submit">Login</button>
                          </Col>
                        </Row>

                      </Form>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </section>

        </div>
      </main>

      <footer className="footer">
        <div className="copyright text-center">
          &copy; Copyright <strong><span>Study Abroad Consultancy</span></strong>. All Rights Reserved <strong>
            <Link to="https://softqry.com/" target="_blank"><span>powered by softquery</span></Link></strong>
        </div>
      </footer>
    </div>
  );
};

export default Login;
