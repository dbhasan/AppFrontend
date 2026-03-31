import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { useGlobalContext } from "../../context/useGlobalContext";
import api from "../../config/axios";
import toast from "react-hot-toast";

import { Col, Form, Row, Spinner } from "react-bootstrap";

import Modals from "../../component/common/modal";
import FormInput from "../../component/common/input";
import SubmitButton from "../../component/buttons/submit";
import Status from "../../component/common/status";

const CreateChamber = () => {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [isLoading, setIsLoading] = useState(false);
  const { closeModal } = useGlobalContext();

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      const response = await api.post("/chamber-insert", data);
      if (response.data.status === true) {
        toast.success(response.data.message);
        queryClient.invalidateQueries(["chambers"]);
        closeModal("addChamber");
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add chamber");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modals modalId="addChamber" title="Add Chamber">
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row className="g-4">
          <Col md={12}>
            <FormInput
              label={
                <small>
                  Name <span className="text-danger">*</span>
                </small>
              }
              name="name"
              type="text"
              register={register}
              errors={errors}
              validation={{ required: "This field is required" }}
            />
          </Col>

          {/* Payment Status */}
          <Col md={12}>
            <Status
              label={<small>Status <span className="text-danger">*</span></small>}
              name="status"
              register={register}
              errors={errors}
              options={[
                { label: "Active", value: "active" },
                { label: "Inactive", value: "inactive" },
              ]}
              validation={{ required: "This field is required" }}
              defaultValue="active"
            />
          </Col>

          {/* Optional: You can add a status field if you want to allow setting status here */}

          <Col md={12}>
            <SubmitButton
              onClickFn={handleSubmit(onSubmit)}
              disabled={isLoading}
              buttonText={
                isLoading ? <Spinner animation="border" size="sm" /> : "Submit"
              }
            />
          </Col>
        </Row>
      </Form>
    </Modals>
  );
};

export default CreateChamber;
