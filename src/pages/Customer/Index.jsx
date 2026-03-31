import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../../config/axios";
import { useGlobalContext } from "../../context/useGlobalContext";
import { Table, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import PenIcon from "../../component/icons/pen";
import TrashIcon from "../../component/icons/trash";
import CreateButton from "../../component/buttons/create";
import Create from "./Create";
import Edit from "./Edit";
import FormSearch from "../../component/common/search";
import Paginate from "../../component/common/pagination";
import useDebounce from "../../hooks/useDebounce";
import { confirmDelete } from "../../utils/confirmDelete";

import useLanguage from "../../hooks/useLanguage";
import { toBanglaNumber } from "../../utils/numberConverter";

const Customer = () => {
  const { openModal } = useGlobalContext();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [singleData, setSingleData] = useState({});
  const [page, setPage] = useState(1);
  const [perPage] = useState(10);

  const { t, currentLanguage } = useLanguage();

  const formatNumber = (value) =>
    currentLanguage === "bn" ? toBanglaNumber(value) : value;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["customers", debouncedSearchTerm, page],
    queryFn: async () => {
      const { data } = await api.get(
        `/customer-index?search=${debouncedSearchTerm}&page=${page}&per_page=${perPage}`
      );
      return data;
    },
    keepPreviousData: true,
  });

  const handleDelete = async (id) => {
    try {
      const isConfirmed = await confirmDelete(
        "Are you sure?",
        "This action cannot be undone!"
      );

      if (isConfirmed) {
        const { data } = await api.delete(`/customer-destroy/${id}`);

        if (data.status === true) {
          toast.success(data.message || "Customer deleted successfully.");
          queryClient.invalidateQueries({ queryKey: ["customers"] });
        } else {
          toast.error(data.message || "Failed to delete customer.");
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  if (isError)
    return <div className="text-danger">Error: {error.message}</div>;

  return (
    <div>
      <div className="d-flex justify-content-between">
        <div className="pagetitle">
          <p className="mb-0 fw-bold">{t("Customer")}</p>
          <nav>
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link className="link" to="/">Home</Link>
              </li>
              <li className="breadcrumb-item active">{t("View")}</li>
            </ol>
          </nav>
        </div>
        <div className="text-end">
          <CreateButton onClickFn={() => openModal("addCustomer")} />
        </div>
      </div>

      {/* Search */}
      <div className="col-12 mb-3">
        <div className="d-flex align-items-center justify-content-end">
          <div className="pe-3">{t("Search")}:</div>
          <FormSearch
            name="name"
            handleSearch={(e) => setSearchTerm(e.target.value)}
            value={searchTerm}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="d-flex justify-content-center py-5">
          <Spinner animation="border" />
        </div>
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr className="align-top">
              <th>#</th>
              <th>{t("Name")}</th>
              <th>{t("Father")}</th>
              <th>{t("Phone")}</th>
              <th>{t("NID")}</th>
              <th>{t("Address")}</th>
              <th>{t("Status")}</th>
              <th className="text-end">{t("Action")}</th>
            </tr>
          </thead>
          <tbody>
            {data?.data?.data?.map((customer) => (
              <tr key={customer.id}>
                <td>{formatNumber(customer.id)}</td>
                <td>{customer.name}</td>
                <td>{customer.father}</td>
                <td>{formatNumber(customer.phone)}</td>
                <td>{formatNumber(customer.nid)}</td>
                <td>{customer.address}</td>
                <td>{customer.status}</td>
                <td>
                  <div className="d-flex gap-1 justify-content-end">
                    <PenIcon
                      onClickFn={() => {
                        setSingleData(customer);
                        openModal("editCustomer");
                      }}
                    />
                    <TrashIcon onClickFn={() =>
                      handleDelete(customer.id)
                    } />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <div className="d-flex justify-content-end">
        <Paginate
          data={data?.data}
          page={page}
          setPage={setPage}
        />
      </div>

      
      <Create />
      <Edit singleData={singleData} />
    </div>
  );
};

export default Customer;