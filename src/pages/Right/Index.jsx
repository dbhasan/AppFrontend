import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../../config/axios";
import Swal from "sweetalert2";
import { useGlobalContext } from "../../context/useGlobalContext";
import { Table, Spinner } from "react-bootstrap";
import PenIcon from "../../component/icons/pen";
import TrashIcon from "../../component/icons/trash";
import CreateButton from "../../component/buttons/create";
import Create from "./Create";
import Edit from "./Edit";
import FormSearch from "../../component/common/search";
import { Link } from "react-router-dom";
import Paginate from "../../component/common/pagination";
import useDebounce from "../../hooks/useDebounce";
import { confirmDelete } from "../../utils/confirmDelete";
import toast from "react-hot-toast";

const Right = () => {
  const { openModal } = useGlobalContext();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [singleData, setSingleData] = useState({});
  const [page, setPage] = useState(1);
  const [perPage] = useState(10);

  // Fetch country data
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["rights", debouncedSearchTerm, page],
    queryFn: async () => {
      const { data } = await api.get(
        `/role-right/get-right?search=${debouncedSearchTerm}&page=${page}&per_page=${perPage}`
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
        const { data } = await api.delete(`/role-right/delete-right/${id}`);

        if (data.status === true) {
          toast.success(data.message || "Right has been deleted successfully.");
          queryClient.invalidateQueries(["rights"]);
        } else {
          toast.error(data.message || "Failed to delete right.");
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
          <h1>Right</h1>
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
          <CreateButton onClickFn={() => openModal("addRight")} />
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
            <th>Module</th>
            <th className="text-end">Action</th>
          </tr>
        </thead>
        <tbody>
          {data?.data?.data?.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.module}</td>
              <td>
                <div className="d-flex gap-1 justify-content-end">
                  <PenIcon
                    onClickFn={() => {
                      openModal("editRight");
                      setSingleData(item);
                    }}
                  />
                  <TrashIcon onClickFn={() => handleDelete(item.id)} />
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

export default Right;
