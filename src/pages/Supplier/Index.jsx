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

const Agent = () => {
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

  // Fetch Supplier Data
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["suppliers", debouncedSearchTerm, page],
    queryFn: async () => {
      const res = await api.get(
        `/supplier-index?search=${debouncedSearchTerm}&page=${page}&per_page=${perPage}`
      );
      return res.data;
    },
    keepPreviousData: true,
  });

  // Delete Supplier
  const handleDelete = async (id) => {
    try {
      const isConfirmed = await confirmDelete(
        "Are you sure?",
        "This action cannot be undone!"
      );

      if (isConfirmed) {
        const res = await api.delete(`/supplier-destroy/${id}`);

        if (res.data.status === true) {
          toast.success(res.data.message || "Supplier deleted successfully.");
          queryClient.invalidateQueries({ queryKey: ["suppliers"] });
        } else {
          toast.error(res.data.message || "Failed to delete supplier.");
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  if (isError) return <div className="text-danger">Error: {error.message}</div>;

  return (
    <div>
      <div className="d-flex justify-content-between">
        <div className="pagetitle">
          <p className="mb-0 fw-bold">{t("Supplier")}</p>
          <nav>
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link className="link" to="/">
                  Home
                </Link>
              </li>
              <li className="breadcrumb-item active">{t("View")}</li>
            </ol>
          </nav>
        </div>

        <div className="text-end">
          <CreateButton onClickFn={() => openModal("addSupplier")} />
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
              <th>{t("Company")}</th>
              <th>{t("Phone")}</th>
              <th>{t("NID")}</th>
              <th>{t("Address")}</th>
              <th>{t("Status")}</th>
              <th className="text-end">{t("Action")}</th>
            </tr>
          </thead>

          <tbody>
            {data?.data?.data?.map((supplier) => (
              <tr key={supplier.id}>
                <td>{formatNumber(supplier.id)}</td>
                <td>{supplier.name}</td>
                <td>{supplier.company}</td>
                <td>{formatNumber(supplier.phone)}</td>
                <td>{formatNumber(supplier.nid)}</td>
                <td>{supplier.address}</td>
                <td>{supplier.status}</td>

                <td>
                  <div className="d-flex gap-1 justify-content-end">
                    <PenIcon
                      onClickFn={() => {
                        setSingleData(supplier);
                        openModal("editSupplier");
                      }}
                    />

                    <TrashIcon onClickFn={() => handleDelete(supplier.id)} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <div className="d-flex justify-content-end">
        <Paginate data={data?.data} page={page} setPage={setPage} />
      </div>

      <Create />
      <Edit singleData={singleData} />
    </div>
  );
};

export default Agent;