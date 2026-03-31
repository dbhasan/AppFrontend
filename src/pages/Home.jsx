import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import api from "../config/axios";
import { Table, Spinner } from "react-bootstrap";
// import { resource } from "../utils/data";

const Home = () => {


  return (
    <div>
      <section className="section dashboard">
        <div className="row">

          <div className="col-sm-6 col-md-4">
            <div className="card info-card sales-card">
              <div className="filter">
                <a className="icon" href="#" data-bs-toggle="dropdown"><i className="bi bi-three-dots"></i></a>
                <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                  <li className="dropdown-header text-start">
                    <h6>Filter</h6>
                  </li>
                  <li><a className="dropdown-item" href="#">ALL Data</a></li>
                  <li><a className="dropdown-item" href="#">Today</a></li>
                  <li><a className="dropdown-item" href="#">This Month</a></li>
                  <li><a className="dropdown-item" href="#">This Year</a></li>
                </ul>
              </div>
              <div className="card-body">
                <h5 className="card-title">Total Agency <span>| Today</span></h5>
                <div className="d-flex align-items-center">
                  <div className="card-icon rounded-circle d-flex align-items-center justify-content-center">
                    <i className="bi bi-gem"></i>
                  </div>
                  <div className="ps-3">
                    <h6>10000</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-sm-6 col-md-4">
            <div className="card info-card sales-card">
              <div className="filter">
                <a className="icon" href="#" data-bs-toggle="dropdown"><i className="bi bi-three-dots"></i></a>
                <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                  <li className="dropdown-header text-start">
                    <h6>Filter</h6>
                  </li>
                  <li><a className="dropdown-item" href="#">ALL Data</a></li>
                  <li><a className="dropdown-item" href="#">Today</a></li>
                  <li><a className="dropdown-item" href="#">This Month</a></li>
                  <li><a className="dropdown-item" href="#">This Year</a></li>
                </ul>
              </div>
              <div className="card-body">
                <h5 className="card-title">Active Agency <span>| Today</span></h5>
                <div className="d-flex align-items-center">
                  <div className="card-icon rounded-circle d-flex align-items-center justify-content-center">
                    <i className="bi bi-gem"></i>
                  </div>
                  <div className="ps-3">
                    <h6>10000</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-sm-6 col-md-4">
            <div className="card info-card sales-card">
              <div className="filter">
                <a className="icon" href="#" data-bs-toggle="dropdown"><i className="bi bi-three-dots"></i></a>
                <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                  <li className="dropdown-header text-start">
                    <h6>Filter</h6>
                  </li>
                  <li><a className="dropdown-item" href="#">ALL Data</a></li>
                  <li><a className="dropdown-item" href="#">Today</a></li>
                  <li><a className="dropdown-item" href="#">This Month</a></li>
                  <li><a className="dropdown-item" href="#">This Year</a></li>
                </ul>
              </div>
              <div className="card-body">
                <h5 className="card-title">Pending Agency <span>| Today</span></h5>
                <div className="d-flex align-items-center">
                  <div className="card-icon rounded-circle d-flex align-items-center justify-content-center">
                    <i className="bi bi-gem"></i>
                  </div>
                  <div className="ps-3">
                    <h6>10000</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-md-4">
            <div className="card info-card sales-card">
              <div className="filter">
                <a className="icon" href="#" data-bs-toggle="dropdown"><i className="bi bi-three-dots"></i></a>
                <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                  <li className="dropdown-header text-start">
                    <h6>Filter</h6>
                  </li>
                  <li><a className="dropdown-item" href="#">ALL Data</a></li>
                  <li><a className="dropdown-item" href="#">Today</a></li>
                  <li><a className="dropdown-item" href="#">This Month</a></li>
                  <li><a className="dropdown-item" href="#">This Year</a></li>
                </ul>
              </div>
              <div className="card-body">
                <h5 className="card-title">University <span> | Today</span></h5>
                <div className="d-flex align-items-center">
                  <div className="card-icon rounded-circle d-flex align-items-center justify-content-center">
                    <i className="bi bi-mortarboard"></i>
                  </div>
                  <div className="ps-3">
                    <h6>10000</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-md-4">
            <div className="card info-card sales-card">
              <div className="filter">
                <a className="icon" href="#" data-bs-toggle="dropdown"><i className="bi bi-three-dots"></i></a>
                <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                  <li className="dropdown-header text-start">
                    <h6>Filter</h6>
                  </li>
                  <li><a className="dropdown-item" href="#">ALL Data</a></li>
                  <li><a className="dropdown-item" href="#">Today</a></li>
                  <li><a className="dropdown-item" href="#">This Month</a></li>
                  <li><a className="dropdown-item" href="#">This Year</a></li>
                </ul>
              </div>
              <div className="card-body">
                <h5 className="card-title">Country <span>| Today</span></h5>
                <div className="d-flex align-items-center">
                  <div className="card-icon rounded-circle d-flex align-items-center justify-content-center">
                    <i className="bi bi-gem"></i>
                  </div>
                  <div className="ps-3">
                    <h6>10000</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>


          <div className="col-sm-6 col-md-4">
            <div className="card info-card revenue-card">
              <div className="filter">
                <a className="icon" href="#" data-bs-toggle="dropdown"><i className="bi bi-three-dots"></i></a>
                <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                  <li className="dropdown-header text-start">
                    <h6>Filter</h6>
                  </li>
                  <li><a className="dropdown-item" href="#">ALL Data</a></li>
                  <li><a className="dropdown-item" href="#">Today</a></li>
                  <li><a className="dropdown-item" href="#">This Month</a></li>
                  <li><a className="dropdown-item" href="#">This Year</a></li>
                </ul>
              </div>
              <div className="card-body">
                <h5 className="card-title">State <span>| Today</span></h5>
                <div className="d-flex align-items-center">
                  <div className="card-icon rounded-circle d-flex align-items-center justify-content-center">
                    <i className="bi bi-window-stack"></i>
                  </div>
                  <div className="ps-3">
                    <h6>10000</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>



          <div className="col-sm-6 col-md-4">
            <div className="card info-card sales-card">
              <div className="filter">
                <a className="icon" href="#" data-bs-toggle="dropdown"><i className="bi bi-three-dots"></i></a>
                <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                  <li className="dropdown-header text-start">
                    <h6>Filter</h6>
                  </li>
                  <li><a className="dropdown-item" href="#">ALL Data</a></li>
                  <li><a className="dropdown-item" href="#">Today</a></li>
                  <li><a className="dropdown-item" href="#">This Month</a></li>
                  <li><a className="dropdown-item" href="#">This Year</a></li>
                </ul>
              </div>
              <div className="card-body">
                <h5 className="card-title">Program <span>| Today</span></h5>
                <div className="d-flex align-items-center">
                  <div className="card-icon rounded-circle d-flex align-items-center justify-content-center">
                    <i className="bi bi-wallet"></i>
                  </div>
                  <div className="ps-3">
                    <h6>100000</h6>
                    <span className="text-success small pt-1 fw-bold">1000</span> <span className="text-muted small pt-2 ps-1">Pending</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-md-4">
            <div className="card info-card revenue-card">
              <div className="filter">
                <a className="icon" href="#" data-bs-toggle="dropdown"><i className="bi bi-three-dots"></i></a>
                <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                  <li className="dropdown-header text-start">
                    <h6>Filter</h6>
                  </li>
                  <li><a className="dropdown-item" href="#">ALL Data</a></li>
                  <li><a className="dropdown-item" href="#">Today</a></li>
                  <li><a className="dropdown-item" href="#">This Month</a></li>
                  <li><a className="dropdown-item" href="#">This Year</a></li>
                </ul>
              </div>
              <div className="card-body">
                <h5 className="card-title">Course <span>| Today</span></h5>
                <div className="d-flex align-items-center">
                  <div className="card-icon rounded-circle d-flex align-items-center justify-content-center">
                    <i className="bi bi-database-lock"></i>
                  </div>
                  <div className="ps-3">
                    <h6>50000</h6>
                    <span className="text-success small pt-1 fw-bold">500</span> <span className="text-muted small pt-2 ps-1">Pending</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-md-4">
            <div className="card info-card sales-card">
              <div className="filter">
                <a className="icon" href="#" data-bs-toggle="dropdown"><i className="bi bi-three-dots"></i></a>
                <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                  <li className="dropdown-header text-start">
                    <h6>Filter</h6>
                  </li>
                  <li><a className="dropdown-item" href="#">ALL Data</a></li>
                  <li><a className="dropdown-item" href="#">Today</a></li>
                  <li><a className="dropdown-item" href="#">This Month</a></li>
                  <li><a className="dropdown-item" href="#">This Year</a></li>
                </ul>
              </div>
              <div className="card-body">
                <h5 className="card-title">Language <span>| ALL</span></h5>
                <div className="d-flex align-items-center">
                  <div className="card-icon rounded-circle d-flex align-items-center justify-content-center">
                    <i className="bi bi-credit-card-2-back"></i>
                  </div>
                  <div className="ps-3">
                    <h6>3000</h6>
                    <span className="text-success small pt-1 fw-bold">1000</span> <span className="text-muted small pt-2 ps-1">Received</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section >


      <section className="section dashboard">
        <div className="row">

          <div className="row">
            <div className="col-lg-8">
              <div className="row">

                <div className="col-lg-12">
                  <div className="card recent-sales overflow-auto">
                    <div className="card-body">
                      <h5 className="card-title">Application Fees </h5>
                      <table className="table table-borderless datatable">
                        <thead>
                          <tr>
                            <th scope="col">#</th>
                            <th scope="col">Student</th>
                            <th scope="col">University</th>
                            <th scope="col">Payment</th>
                            <th scope="col" className="text-end">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td scope="row">#2457</td>
                            <td>Brandon Jacob</td>
                            <td>Brandon Jacob</td>
                            <td>1000</td>
                            <td className="text-end"><span className="badge bg-success ">Approved</span></td>
                          </tr>
                          <tr>
                            <td scope="row">#2457</td>
                            <td>Brandon Jacob</td>
                            <td>Brandon Jacob</td>
                            <td>1000</td>
                            <td className="text-end"><span className="badge bg-danger">Pending</span></td>
                          </tr>
                          <tr>
                            <td scope="row">#2457</td>
                            <td>Brandon Jacob</td>
                            <td>Brandon Jacob</td>
                            <td>1000</td>
                            <td className="text-end"><span className="badge bg-success">Approved</span></td>
                          </tr>
                          <tr>
                            <td scope="row">#2457</td>
                            <td>Brandon Jacob</td>
                            <td>Brandon Jacob</td>
                            <td>1000</td>
                            <td className="text-end"><span className="badge bg-danger">Pending</span></td>
                          </tr>
                          <tr>
                            <td scope="row">#2457</td>
                            <td>Brandon Jacob</td>
                            <td>Brandon Jacob</td>
                            <td>1000</td>
                            <td className="text-end"><span className="badge bg-success">Approved</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <div className="col-lg-4">
              <div className="row">

                <div className="col-lg-12">
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title">Consultant Activity <span>| Today</span></h5>
                      <div className="filter">
                        <a className="icon" href="#" data-bs-toggle="dropdown"><i className="bi bi-three-dots"></i></a>
                        <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                          <li className="dropdown-header text-start">
                            <h6>Filter</h6>
                          </li>
                          <li><a className="dropdown-item" href="#">ALL Data</a></li>
                          <li><a className="dropdown-item" href="#">Today</a></li>
                          <li><a className="dropdown-item" href="#">This Month</a></li>
                          <li><a className="dropdown-item" href="#">This Year</a></li>
                        </ul>
                      </div>


                      <div className="activity">

                        <div className="activity-item d-flex">
                          <div className="activite-label w-75">No Answer</div>
                          <i className='bi bi-circle-fill activity-badge text-success align-self-start'></i>
                          <div className="activity-content"><strong>50000</strong></div>
                        </div>

                        <div className="activity-item d-flex">
                          <div className="activite-label w-75">Busy</div>
                          <i className='bi bi-circle-fill activity-badge text-danger align-self-start'></i>
                          <div className="activity-content"><strong>50000</strong></div>
                        </div>

                        <div className="activity-item d-flex">
                          <div className="activite-label w-75">Switched Off</div>
                          <i className='bi bi-circle-fill activity-badge text-primary align-self-start'></i>
                          <div className="activity-content"><strong>50000</strong></div>
                        </div>

                        <div className="activity-item d-flex">
                          <div className="activite-label w-75">Call Again</div>
                          <i className='bi bi-circle-fill activity-badge text-info align-self-start'></i>
                          <div className="activity-content"><strong>50000</strong></div>
                        </div>

                        <div className="activity-item d-flex">
                          <div className="activite-label w-75">Wrong Number</div>
                          <i className='bi bi-circle-fill activity-badge text-warning align-self-start'></i>
                          <div className="activity-content"><strong>50000</strong></div>
                        </div>

                        <div className="activity-item d-flex">
                          <div className="activite-label w-75">Not Interested</div>
                          <i className='bi bi-circle-fill activity-badge text-muted align-self-start'></i>
                          <div className="activity-content"><strong>50000</strong></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

    </div >
  );
};

export default Home;