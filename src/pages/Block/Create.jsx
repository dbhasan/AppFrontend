import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { useGlobalContext } from "../../context/useGlobalContext";
import toast from "react-hot-toast";
import api from "../../config/axios";
import Modals from "../../component/common/modal";
import { Col, Form, Row, Spinner } from "react-bootstrap";
import FormInput from "../../component/common/input";
import SubmitButton from "../../component/buttons/submit";
import ReactSelect from "../../component/common/ReactSelect";

const CreateBlock = ({ chambers }) => {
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
  const [floors, setFloors] = useState([]);

  const onSubmit = async (data) => {
    data.chamber_id = data.chamber_id.value;
    data.floor_id = data.floor_id.value;

    setIsLoading(true);
    try {
      const response = await api.post("/block-insert", data);
      if (response.data.status === true) {
        toast.success(response.data.message || "Block created successfully");
        queryClient.invalidateQueries(["blocks"]);
        closeModal("addBlock");
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChamberChange = async (selected) => {
    try {
      const response = await api.get(
        `/floor-by-chamber?chamber_id=${selected.value}`
      );
      if (response.data.status === true) {
        setFloors(response.data.data);
      } else {
        setFloors([]);
      }
    } catch (error) {
      console.error("Failed to fetch floors:", error);
      setFloors([]);
    }
  };

  return (
    <Modals modalId="addBlock" title="Add New Block">
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row className="g-4">
          {/* Chamber Select */}
          <Col md={12}>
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
                  setSelectedData={(value) => {
                    field.onChange(value);
                    handleChamberChange(value);
                  }}
                />
              )}
            />
            {errors.chamber_id && (
              <span className="text-sm text-red-700">{errors.chamber_id.message}</span>
            )}
          </Col>

          {/* Floor Select */}
          <Col md={12}>
            <label className="label mb-2">
              <span className="label-text text-zinc-800 text-sm font-medium">
                Select Floor <span className="text-danger">*</span>
              </span>
            </label>
            <Controller
              name="floor_id"
              control={control}
              rules={{ required: "Floor is required" }}
              render={({ field }) => (
                <ReactSelect
                  arrayData={floors}
                  selectedData={field.value || null}
                  setSelectedData={(value) => field.onChange(value)}
                />
              )}
            />
            {errors.floor_id && (
              <span className="text-sm text-red-700">{errors.floor_id.message}</span>
            )}
          </Col>

          {/* Block Name */}
          <Col md={12}>
            <FormInput
              label={
                <small>
                  Block Name <span className="text-danger">*</span>
                </small>
              }
              name="name"
              register={register}
              errors={errors}
              validation={{ required: "Block name is required" }}
            />
          </Col>

          {/* Capacity */}
          <Col md={12}>
            <FormInput
              label={<small>Capacity</small>}
              name="capacity"
              register={register}
              errors={errors}
              validation={{ required: "Capacity is required" }}
              type="number"
            />
          </Col>

          {/* Submit Button */}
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

export default CreateBlock;
