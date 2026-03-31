import { useQuery, useMutation, QueryClient, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Spinner, Button } from "react-bootstrap";
import { BsArrowLeft } from "react-icons/bs";
import api from "../../config/axios";
import toast from "react-hot-toast";

export default function RoleRightEdit({ singleData,setDetails }) {
  const [selectedRights, setSelectedRights] = useState([]);
  const roleId = singleData.id;
  const queryClient = useQueryClient();

  // Fetch rights grouped by module
  const { data, isLoading } = useQuery({
    queryKey: ["role-rights", roleId],
    queryFn: async () => {
      const { data } = await api.get(`/role-right/get-role-right?role_id=${roleId}`);
      setSelectedRights(data.selected_rights);
      return data.rights;
    },
    enabled: !!roleId,
  });

  // Handle checkbox toggle
  const handleCheck = (rightId) => {
    setSelectedRights((prev) =>
      prev.includes(rightId)
        ? prev.filter((id) => id !== rightId)
        : [...prev, rightId]
    );
  };

  // Save Permissions
  const mutation = useMutation({
    mutationFn: async () => {
      await api.post("/role-right/update-role-right", {
        role_id: roleId,
        selected_rights: selectedRights,
      });
    },
    onSuccess: () => {
      toast.success("Permissions updated successfully!");
      queryClient.invalidateQueries(["role-rights-specific", roleId]);
    },
  });

  return (
    <div className="p-4">
      <p
        onClick={() => setDetails(false)}
        className="text-20 cursor-pointer flex gap-2 text-zinc-800 font-semibold"
      >
        <BsArrowLeft size={32} /> Role Right
      </p>

      {isLoading ? (
        <Spinner animation="border" />
      ) : (
        <div className="overflow-x-auto">
          <table className="table mt-6">
            <thead>
              <tr className="bg-zinc-200">
                <th>SL</th>
                <th>Module</th>
                <th>Right</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(data || {}).map(([module, rights], index) => (
                <tr key={module}>
                  <td>{index + 1}</td>
                  <td>{module}</td>
                  <td>
                    {rights?.map((right) => (
                      <label key={right.id} className="p-2">
                        <input
                          type="checkbox"
                          checked={selectedRights.includes(right.id)}
                          onChange={() => handleCheck(right.id)}
                        />
                        <span className="p-2">{right.name}</span>
                      </label>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Button className="mt-4" onClick={() => mutation.mutate()} disabled={mutation.isLoading}>
            {mutation.isLoading ? "Saving..." : "Save"}
          </Button>
        </div>
      )}
    </div>
  );
}
