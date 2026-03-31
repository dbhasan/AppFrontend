import { Link } from "react-router-dom";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../../config/axios";
import { Table, Spinner } from "react-bootstrap";
import { useGlobalContext } from "../../context/useGlobalContext";
import CreateButton from "../../component/buttons/create";
import Create from "./Create";
import Edit from "./Edit";
import FormSearch from "../../component/common/search";
import Paginate from "../../component/common/pagination";
import useDebounce from "../../hooks/useDebounce";
import { confirmDelete } from "../../utils/confirmDelete";
import toast from "react-hot-toast";
import PenIcon from "../../component/icons/pen";
import TrashIcon from "../../component/icons/trash";

const Block = () => {
  const { openModal } = useGlobalContext();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [singleData, setSingleData] = useState({});
  const [page, setPage] = useState(1);
  const [perPage] = useState(10);

  // Fetch blocks with chambers and floors
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["blocks", debouncedSearchTerm, page],
    queryFn: async () => {
      const res = await api.get(
        `/block-index?search=${debouncedSearchTerm}&page=${page}&per_page=${perPage}`
      );
      return res.data;
    },
    keepPreviousData: true,
  });

  // Delete block
  const handleDelete = async (id) => {
    try {
      const isConfirmed = await confirmDelete(
        "Are you sure?",
        "This action cannot be undone!"
      );

      if (!isConfirmed) return;

      const { data } = await api.delete(`/block-destroy/${id}`);
      if (data.status) {
        toast.success(data.message || "Block deleted successfully.");
        queryClient.invalidateQueries(["blocks"]);
      } else {
        toast.error(data.message || "Failed to delete block.");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  if (isLoading)
    return (
      <div className="d-flex justify-content-center my-5">
        <Spinner animation="border" />
      </div>
    );

  if (isError)
    return (
      <div className="text-danger">
        Error fetching blocks: {error.message}
      </div>
    );

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between">
        <div className="pagetitle">
          <h1>Blocks</h1>
          <nav>
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link className="link" to="">Home</Link>
              </li>
              <li className="breadcrumb-item active">View</li>
            </ol>
          </nav>
        </div>
        <div className="text-end pt-1">
          <CreateButton onClickFn={() => openModal("addBlock")} />
        </div>
      </div>

      {/* Search */}
      <div className="col-12 mb-3">
        <div className="d-flex align-items-center justify-content-end">
          <div className="pe-3">Search:</div>
          <FormSearch
            name="name"
            handleSearch={(e) => setSearchTerm(e.target.value)}
            value={searchTerm}
          />
        </div>
      </div>

      {/* Table */}
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Chamber</th>
            <th>Floor</th>
            <th>Name</th>
            <th>Capacity</th>
            <th>Stock</th>
            <th>Balance</th>
            <th>Status</th>
            <th className="text-end">Action</th>
          </tr>
        </thead>
        <tbody>
          {data?.data?.data?.map((block) => (
            <tr key={block.id}>
              <td>{block.id}</td>
              <td>{block.chamber?.name}</td>
              <td>{block.floor?.name}</td>
              <td>{block.name}</td>
              <td>{block.capacity}</td>
              <td>{block.stock}</td>
              <td>{block.balance}</td>
              <td>{block.status}</td>
              <td>
                <div className="d-flex gap-1 justify-content-end">
                  <PenIcon
                    onClickFn={() => {
                      openModal("editBlock");
                      setSingleData(block);
                    }}
                  />
                  <TrashIcon onClickFn={() => handleDelete(block.id)} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Pagination */}
      <div className="d-flex justify-content-end">
        <Paginate
          data={data?.data} // <- pass paginated object
          page={page}
          setPage={setPage}
        />
      </div>

      {/* Modals */}
      <Create chambers={data?.chambers} floors={data?.floors} />
      <Edit
        singleData={singleData}
        chambers={data?.chambers}
        floors={data?.floors}
      />
    </div>
  );
};

export default Block;
