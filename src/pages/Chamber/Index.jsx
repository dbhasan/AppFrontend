import { Link } from "react-router-dom";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useGlobalContext } from "../../context/useGlobalContext";
import api from "../../config/axios";
import Swal from "sweetalert2";
import { Table, Spinner } from "react-bootstrap";
import PenIcon from "../../component/icons/pen";
import TrashIcon from "../../component/icons/trash";
import CreateButton from "../../component/buttons/create";
import Create from "./Create";
import Edit from "./Edit";
import FormSearch from "../../component/common/search";
import Paginate from "../../component/common/pagination";
import useDebounce from "../../hooks/useDebounce";
import { confirmDelete } from "../../utils/confirmDelete";
import toast from "react-hot-toast";

const Chamber = () => {
  const { openModal } = useGlobalContext();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [singleData, setSingleData] = useState({});
  const [page, setPage] = useState(1);
  const [perPage] = useState(10);

  // Fetch chamber data
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["chambers", debouncedSearchTerm, page],
    queryFn: async () => {
      const { data } = await api.get(
        `/chamber-index?search=${debouncedSearchTerm}&page=${page}&per_page=${perPage}`
      );
      return data;
    },
    keepPreviousData: true,
  });


  // Handle Delete Function
  const handleDelete = async (id) => {
    try {
      const isConfirmed = await confirmDelete(
        "Are you sure?",
        "This action cannot be undone!"
      );

      if (isConfirmed) {
        const { data } = await api.delete(`/chamber-destroy/${id}`);

        if (data.status === true) {
          toast.success(data.message || "Chamber has been deleted successfully.");
          queryClient.invalidateQueries(["chambers"]);
        } else {
          toast.error(data.message || "Failed to delete chamber.");
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };


  if (isLoading) return <Spinner animation="border" />;
  if (isError) return <div className="text-danger">Error: {error.message}</div>;

  return (
    <div>
      <div className="d-flex justify-content-between">
        <div className="pagetitle">
          <h1>Chamber</h1>
          <nav>
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link className="link" to="">
                  Home
                </Link>
              </li>
              <li className="breadcrumb-item active">View</li>
            </ol>
          </nav>
        </div>
        <div className="text-end pt-1">
          <CreateButton onClickFn={() => openModal("addChamber")} />
        </div>
      </div>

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

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th className="text-end">Status</th>
            <th className="text-end">Action</th>
          </tr>
        </thead>
        <tbody>
          {data?.data?.data?.map((chamber) => (
            <tr key={chamber.id}>
              <td>{chamber.id}</td>
              <td>{chamber.name}</td>
              <td className="text-end">{chamber.status}</td>
              <td>
                <div className="d-flex gap-1 justify-content-end">
                  <PenIcon
                    onClickFn={() => {
                      openModal("editChamber");
                      setSingleData(chamber);
                    }}
                  />
                  <TrashIcon onClickFn={() => handleDelete(chamber.id)} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <div className="d-flex justify-content-end">
        <Paginate
          data={data?.data} // <- pass paginated object
          page={page}
          setPage={setPage}
        />
      </div>

      <Create />
      <Edit singleData={singleData} />
    </div>
  );
};

export default Chamber;
