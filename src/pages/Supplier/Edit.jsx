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

import useLanguage from "../../hooks/useLanguage";

const EditSupplier = ({ singleData }) => {
  const queryClient = useQueryClient();
  const { closeModal } = useGlobalContext();
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ mode: "onChange" });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (singleData && Object.keys(singleData).length > 0) {
      reset({
        name: singleData.name || "",
        company: singleData.company || "",
        phone: singleData.phone || "",
        nid: singleData.nid || "",
        address: singleData.address || "",
        status: singleData.status || "Active",
      });
    }
  }, [singleData, reset]);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await api.put(
        `/supplier-update/${singleData.id}`,
        data
      );

      if (response.data.status === true) {
        toast.success(response.data.message || "Supplier updated successfully");
        queryClient.invalidateQueries({ queryKey: ["suppliers"] });
        closeModal("editSupplier");
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modals modalId="editSupplier" title={t("EditSupplier")}>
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
          <Col md={8}>
            <FormInput
              label={<small>{t("Address")}</small>}
              name="address"
              register={register}
              errors={errors}
              as="textarea"
            />
          </Col>

          {/* Status */}
          <Col md={4}>
            <StatusSelect
              label={
                <small>
                  {t("Status")} <span className="text-danger">*</span>
                </small>
              }
              name="status"
              register={register}
              errors={errors}
              validation={{ required: "Status is required" }}
            />
          </Col>

          {/* Submit */}
          <Col md={12}>
            <SubmitButton
              disabled={isLoading}
              buttonText={
                isLoading ? <Spinner animation="border" size="sm" /> : t("Update")
              }
            />
          </Col>

        </Row>
      </Form>
    </Modals>
  );
};

export default EditSupplier;