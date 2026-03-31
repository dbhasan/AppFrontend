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
import SubmitButton from "../../component/buttons/submit";
import ReactSelect from "../../component/common/ReactSelect";
import { formatAndSelect } from "../../utils/selectOptions";

const EditBlock = ({ singleData, chambers }) => {
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
    watch,
  } = useForm({ mode: "onChange" });

  const [isLoading, setIsLoading] = useState(false);
  const { closeModal } = useGlobalContext();
  const [floors, setFloors] = useState([]);
  const [change, setChange] = useState(false);

  useEffect(() => {
    if (singleData && chambers.length > 0) {
      const selectedChamber = formatAndSelect(chambers, singleData.chamber_id);
      const selectedFloor = formatAndSelect(floors, singleData.floor_id);

      if (selectedChamber?.value && !floors.length) {
        handleChamberChange(selectedChamber.value);
      }

      reset({
        name: singleData.name || "",
        capacity: singleData.capacity || "",
        status: singleData.status || "active",
        chamber_id: selectedChamber,
        floor_id: selectedFloor,
      });
    }
  }, [chambers, reset, singleData, floors,]);

  const onSubmit = async (data) => {
    console.log(data);

    data.floor_id = data.floor_id.value;
    data.chamber_id = data.chamber_id.value;

    setIsLoading(true);
    try {
      const response = await api.put(`/block-update/${singleData.id}`, data);
      if (response.data.status === true) {
        toast.success(response.data.message);
        queryClient.invalidateQueries(["blocks"]);
        closeModal("editBlock");
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChamberChange = async (data) => {
    try {
      const response = await api.get(
        `/floor-by-chamber?chamber_id=${data}`
      );
      if (response.data.status === true) {
        setFloors(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching floors:", error);
    }
  };



  return (
    <Modals modalId="editBlock" title="Edit Block">
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row className="g-4">
          <Col md={12}>
            <label className="label mb-2">
              <span className="label-text text-zinc-800 text-sm font-medium">
                Chamber <span className="text-danger">*</span>
              </span>
            </label>
            <Controller
              name="chamber_id"
              control={control}
              rules={{ required: "Chamber is required" }}
              render={({ field }) => (
                <ReactSelect
                  arrayData={chambers}
                  selectedData={field.value}
                  setSelectedData={(val) => {
                    field.onChange(val);
                    if (val?.value) handleChamberChange(val.value);
                  }}
                />
              )}
            />
            {errors.data && (
              <span className="text-sm text-danger">{errors.data.message}</span>
            )}
          </Col>

          <Col md={12}>
            <label className="label mb-2">
              <span className="label-text text-zinc-800 text-sm font-medium">
                Floor <span className="text-danger">*</span>
              </span>
            </label>
            <Controller
              name="floor_id"
              control={control}
              rules={{ required: "Floor is required" }}
              render={({ field }) => (
                <ReactSelect
                  arrayData={floors}
                  selectedData={field.value}
                  setSelectedData={(val) => field.onChange(val)}
                  defaultValues={singleData?.floor_id}
                />
              )}
            />
            {errors.data && (
              <span className="text-sm text-danger">{errors.data.message}</span>
            )}
          </Col>

          <Col md={12}>
            <FormInput
              label={<small>Block Name <span className="text-danger">*</span></small>}
              name="name"
              register={register}
              errors={errors}
              validation={{ required: "Block name is required" }}
            />
          </Col>

          <Col md={12}>
            <FormInput
              label={<small>Capacity <span className="text-danger">*</span></small>}
              name="capacity"
              register={register}
              errors={errors}
              validation={{ required: "Capacity is required" }}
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
              buttonText={isLoading ? <Spinner animation="border" size="sm" /> : "Submit"}
            />
          </Col>
        </Row>
      </Form>
    </Modals>
  );
};

export default EditBlock;
