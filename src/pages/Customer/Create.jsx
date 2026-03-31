import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { useGlobalContext } from "../../context/useGlobalContext";
import { Col, Form, Row, Spinner } from "react-bootstrap";
import toast from "react-hot-toast";

import api from "../../config/axios";
import Modals from "../../component/common/modal";
import FormInput from "../../component/common/input";
import SubmitButton from "../../component/buttons/submit";
import useLanguage from "../../hooks/useLanguage";
import ReactSelect from "../../component/common/ReactSelect";

const CreateCustomer = () => {
  const queryClient = useQueryClient();
  const { closeModal } = useGlobalContext();
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm();

  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await api.post("/customer-insert", data);
      if (response.data.status === true) {
        toast.success(response.data.message || "Customer added successfully");
        queryClient.invalidateQueries(["customers"]);
        closeModal("addCustomer");
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modals modalId="addCustomer" title={t("AddNewCustomer")}>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row className="g-4">

          <Col md={6}>
            <FormInput
              label={<small>{t("Name")} <span className="text-danger">*</span></small>}
              name="name"
              register={register}
              errors={errors}
              validation={{ required: "Name is required" }}
            />
          </Col>

          <Col md={6}>
            <FormInput
              label={<small>{t("Father")} </small>}
              name="father"
              register={register}
              errors={errors}
            />
          </Col>

          <Col md={6}>
            <FormInput
              label={<small>{t("Phone")} <span className="text-danger">*</span></small>}
              name="phone"
              register={register}
              errors={errors}
              validation={{ required: "Phone is required" }}
            />
          </Col>

          <Col md={6}>
            <FormInput
              label={<small>{t("NID")}</small>}
              name="nid"
              register={register}
              errors={errors}
            />
          </Col>

          <Col md={12}>
            <FormInput
              label={<small>{t("Address")}</small>}
              name="address"
              register={register}
              errors={errors}
              as="textarea"
            />
          </Col>

          <Col md={12}>
            <SubmitButton
              onClickFn={handleSubmit(onSubmit)}
              disabled={isLoading}
              buttonText={isLoading ? <Spinner animation="border" size="sm" /> : t("Submit")}
            />
          </Col>

        </Row>
      </Form>
    </Modals>
  );
};

export default CreateCustomer;