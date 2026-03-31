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
import ReactSelect from "../../component/common/ReactSelect";

const CreateFloor = ({ chambers }) => {
  const queryClient = useQueryClient();
  const { closeModal } = useGlobalContext();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm();

  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    data.chamber_id = data.chamber_id.value;
    setIsLoading(true);
    try {
      const response = await api.post("/floor-insert", data);
      if (response.data.status === true) {
        toast.success(response.data.message);
        queryClient.invalidateQueries(["floors"]);
        closeModal("addFloor");
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modals modalId="addFloor" title="Add New Floor">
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

export default CreateFloor;
