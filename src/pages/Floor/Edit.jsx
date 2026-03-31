import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import api from "../../config/axios";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useGlobalContext } from "../../context/useGlobalContext";

import { Col, Form, Row, Spinner } from "react-bootstrap";
import Modals from "../../component/common/modal";
import FormInput from "../../component/common/input";
import SubmitButton from "../../component/buttons/submit";
import ReactSelect from "../../component/common/ReactSelect";
import { formatAndSelect } from "../../utils/selectOptions";
import StatusSelect from "../../component/common/selectStatus";

const EditFloor = ({ singleData, chambers }) => {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm({
    mode: "onChange",
  });
  const [isLoading, setIsLoading] = useState(false);
  const { closeModal } = useGlobalContext();

  useEffect(() => {
    if (singleData) {
      const selectedChamber = formatAndSelect(chambers, singleData.chamber_id);

      reset({
        chamber_id: selectedChamber,
        name: singleData.name || "",
        status: singleData.status || "active",
      });
    }
  }, [singleData, reset, chambers]);

  const onSubmit = async (data) => {
    data.chamber_id = data.chamber_id.value;

    setIsLoading(true);

    try {
      const response = await api.put(`/floor-update/${singleData.id}`, data);
      if (response.data.status === true) {
        toast.success(response.data.message);
        queryClient.invalidateQueries(["floors"]);
        closeModal("editFloor");
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modals modalId="editFloor" title="Edit Floor">
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row className="g-4">
          <Col md={12}>
            <div className="w-full">
              <label className="label mb-2">
                <span className="label-text text-zinc-800 text-sm font-medium">
                  Select Chamber <span className="text-danger">*</span>
                </span>
              </label>
              <Controller
                name="chamber_id"
                control={control}
                rules={{ required: "Chamber is required" }}
                render={({ field }) => (
                  <ReactSelect
                    arrayData={chambers}
                    selectedData={field.value || null}
                    setSelectedData={(value) => field.onChange(value)}
                  />
                )}
              />
              {errors.chamber_id && (
                <span className="text-sm text-red-700">
                  {errors.chamber_id.message}
                </span>
              )}
            </div>
          </Col>

          <Col md={12}>
            <FormInput
              label={
                <small>
                  Floor Name <span className="text-danger">*</span>
                </small>
              }
              name="name"
              register={register}
              errors={errors}
              validation={{ required: "Floor name is required" }}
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
              buttonText={
                isLoading ? (
                  <Spinner animation="border" size="sm" />
                ) : (
                  "Submit"
                )
              }
            />
          </Col>
        </Row>
      </Form>
    </Modals>
  );
};

export default EditFloor;
