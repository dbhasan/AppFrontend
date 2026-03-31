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

const Create = () => {
  const queryClient = useQueryClient();

  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const { closeModal } = useGlobalContext();

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      const response = await api.post("/role-right/store-right", data);
      if (response.data.status === true) {
        toast.success(response.data.message);
        queryClient.invalidateQueries(["rights"]);
        closeModal("addRight");
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add country");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Modals modalId="addRight" title="Add Right">
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Row className="g-4">
            <Col md={12} lg={12}>
              <FormInput
                label={<small>Name <span className="text-danger">*</span></small>}
                name="name"
                type="text"
                register={register}
                errors={errors}
                validation={{ required: "This field is required" }}
              />
            </Col>
            <Col md={12} lg={12}>
              <FormInput
                label={<small>Module <span className="text-danger">*</span></small>}
                name="module"
                type="text"
                register={register}
                errors={errors}
                validation={{ required: "This field is required" }}
              />
            </Col>
            <Col md={12} lg={12}>
              <SubmitButton
                onClickFn={handleSubmit(onSubmit)}
                disabled={isLoading}
                buttonText={isLoading ? <Spinner animation="border" size="sm" /> : "Submit"}
              />
            </Col>
          </Row>
        </Form>
      </Modals>
    </div>
  );
};

export default Create;
