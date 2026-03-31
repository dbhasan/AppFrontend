import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import api from "../../config/axios";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useGlobalContext } from "../../context/useGlobalContext";

import { Col, Form, Row, Spinner } from "react-bootstrap";
import Modals from "../../component/common/modal";
import FormInput from "../../component/common/input";
import SubmitButton from "../../component/buttons/submit";

const Edit = ({ singleData }) => {
  const queryClient = useQueryClient();

  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const { closeModal } = useGlobalContext();

  useEffect(() => {
    if (singleData) {
      reset({
        name: singleData.name || "",
        module: singleData.module || "",

      });
    }
  }, [singleData, reset]);

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      const response = await api.put(`/role-right/update-right/${singleData.id}`, data);
      if (response.data.status === true) {
        toast.success(response.data.message);
        queryClient.invalidateQueries(["rights"]);
        closeModal("editRight");
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Modals modalId="editRight" title="Edit Country">
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Row className="g-4">
            <Col md={12}>
              <FormInput
                label={<small>Name <span className="text-danger">*</span></small>}
                name="name"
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
    </div>
  );
};

export default Edit;
