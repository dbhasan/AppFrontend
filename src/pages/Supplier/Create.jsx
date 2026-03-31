import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { useGlobalContext } from "../../context/useGlobalContext";
import { Col, Form, Row, Spinner } from "react-bootstrap";
import toast from "react-hot-toast";

import api from "../../config/axios";
import Modals from "../../component/common/modal";
import FormInput from "../../component/common/input";
import SubmitButton from "../../component/buttons/submit";

import useLanguage from "../../hooks/useLanguage";

const CreateSupplier = () => {
  const queryClient = useQueryClient();
  const { closeModal } = useGlobalContext();
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await api.post("/supplier-insert", data);

      if (response.data.status === true) {
        toast.success(response.data.message || "Supplier added successfully");
        queryClient.invalidateQueries({ queryKey: ["suppliers"] });
        closeModal("addSupplier");
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modals modalId="addSupplier" title={t("AddNewSupplier")}>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row className="g-4">

          {/* Name */}
          <Col md={6}>
            <FormInput
              label={<small>{t("Name")} <span className="text-danger">*</span></small>}
              name="name"
              register={register}
              errors={errors}
              validation={{ required: "Name is required" }}
            />
          </Col>

          {/* Father */}
          <Col md={6}>
            <FormInput
              label={<small>{t("Company")} <span className="text-danger">*</span></small>}
              name="company"
              register={register}
              errors={errors}
              validation={{ required: "Company name is required" }}
            />
          </Col>

          {/* Phone */}
          <Col md={6}>
            <FormInput
              label={<small>{t("Phone")} <span className="text-danger">*</span></small>}
              name="phone"
              register={register}
              errors={errors}
              validation={{ required: "Phone is required" }}
            />
          </Col>

          {/* NID */}
          <Col md={6}>
            <FormInput
              label={<small>{t("NID")}</small>}
              name="nid"
              register={register}
              errors={errors}
            />
          </Col>

          {/* Address */}
          <Col md={12}>
            <FormInput
              label={<small>{t("Address")}</small>}
              name="address"
              register={register}
              errors={errors}
              as="textarea"
            />
          </Col>

          {/* Submit */}
          <Col md={12}>
            <SubmitButton
              disabled={isLoading}
              buttonText={
                isLoading ? <Spinner animation="border" size="sm" /> : t("Submit")
              }
            />
          </Col>

        </Row>
      </Form>
    </Modals>
  );
};

export default CreateSupplier;