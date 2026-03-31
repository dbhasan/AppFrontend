import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import api from "../../config/axios";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useGlobalContext } from "../../context/useGlobalContext";

import { Col, Form, Row, Spinner } from "react-bootstrap";
import Modals from "../../component/common/modal";
import FormInput from "../../component/common/input";
import StatusSelect from "../../component/common/selectStatus";
import ReactSelect from "../../component/common/ReactSelect";
import SubmitButton from "../../component/buttons/submit";
import { formatAndSelect } from "../../utils/selectOptions";
import useLanguage from "../../hooks/useLanguage";

const EditCustomer = ({ singleData }) => {
  const queryClient = useQueryClient();
  const { closeModal } = useGlobalContext();
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm({ mode: "onChange" });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (singleData && Object.keys(singleData).length > 0) {
      reset({
        name: singleData.name || "",
        father: singleData.father || "",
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
      const response = await api.put(`/customer-update/${singleData.id}`, data);
      if (response.data.status === true) {
        toast.success(response.data.message || "Customers updated successfully");
        queryClient.invalidateQueries(["customers"]);
        closeModal("editCustomer");
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modals modalId="editCustomer" title={t("EditCustomer")}>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row className="g-4">
>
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
              label={<small>{t("Status")} <span className="text-danger">*</span></small>}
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
              buttonText={isLoading ? <Spinner animation="border" size="sm" /> : t("Update")}
            />
          </Col>

        </Row>
      </Form>
    </Modals>
  );
};

export default EditCustomer;