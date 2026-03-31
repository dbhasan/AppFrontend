import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import api from "../../config/axios";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useGlobalContext } from "../../context/useGlobalContext";

import { Col, Form, Row, Spinner } from "react-bootstrap";
import Modals from "../../component/common/modal";
import FormInput from "../../component/common/input";
import StatusSelect from "../../component/common/selectStatus";
import SubmitButton from "../../component/buttons/submit";

const EditChamber = ({ singleData }) => {
  const queryClient = useQueryClient();
  const { closeModal } = useGlobalContext();
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (singleData) {
      reset({
        name: singleData.name || "",
        status: singleData.status || "active",
      });
    }
  }, [singleData, reset]);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await api.put(`/chamber-update/${singleData.id}`, data);
      if (response.data.status === true) {
        toast.success(response.data.message);
        queryClient.invalidateQueries(["chambers"]);
        closeModal("editChamber");
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update chamber");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modals modalId="editChamber" title="Edit Chamber">
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row className="g-4">
          <Col md={12}>
            <FormInput
              label={<small>Name <span className="text-danger">*</span></small>}
              name="name"
              register={register}
              errors={errors}
              validation={{ required: "Name is required" }}
            />
          </Col>

          {/* Status */}
          <Col md={12}>
            <StatusSelect
              label={
                <small>
                  Status <span className="text-danger">*</span>
                </small>
              }
              name="status"
              register={register}
              errors={errors}
              validation={{ required: "Status is required" }}
            />
          </Col>

          <Col md={12}>
            <SubmitButton
              onClickFn={handleSubmit(onSubmit)}
              disabled={isLoading}
              buttonText={isLoading ? <Spinner animation="border" size="sm" /> : "Submit"}
            />
          </Col>
        </Row>
      </Form>
    </Modals>
  );
};

export default EditChamber;
