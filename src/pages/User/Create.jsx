import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { Form, Row, Col, Spinner } from "react-bootstrap";
import toast from "react-hot-toast";

import api from "../../config/axios";
import { useGlobalContext } from "../../context/useGlobalContext";

import Modals from "../../component/common/modal";
import FormInput from "../../component/common/input";
import SubmitButton from "../../component/buttons/submit";
import ReactSelect from "../../component/common/ReactSelect";

const CreateUser = ({ roles }) => {
  const { closeModal } = useGlobalContext();
  const queryClient = useQueryClient();

  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    data.role_id = data.role_id.value; // Extract selected role_id
    setIsLoading(true);

    try {
      const response = await api.post("/user-insert", data);

      if (response.data.status === true) {
        toast.success(response.data.message);
        queryClient.invalidateQueries(["users"]);
        closeModal("addUser");
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modals modalId="addUser" title="Add New User">
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row className="g-4">
          <Col md={12}>
            <label className="label mb-2">
              <span className="label-text text-zinc-800 text-sm font-medium">
                Select Role <span className="text-danger">*</span>
              </span>
            </label>
            <Controller
              name="role_id"
              control={control}
              rules={{ required: "Role is required" }}
              render={({ field }) => (
                <ReactSelect
                  arrayData={roles}
                  selectedData={field.value || null}
                  setSelectedData={(value) => field.onChange(value)}
                />
              )}
            />
            {errors.role_id && (
              <span className="text-sm text-red-700">
                {errors.role_id.message}
              </span>
            )}
          </Col>

          <Col md={12}>
            <FormInput
              label={<small>Name <span className="text-danger">*</span></small>}
              name="name"
              register={register}
              errors={errors}
              validation={{ required: "Name is required" }}
            />
          </Col>

          <Col md={12}>
            <FormInput
              label={<small>Email <span className="text-danger">*</span></small>}
              name="email"
              register={register}
              errors={errors}
              validation={{ required: "Email is required" }}
              type="email"
            />
          </Col>

          <Col md={12}>
            <FormInput
              label={<small>Phone <span className="text-danger">*</span></small>}
              name="phone"
              register={register}
              errors={errors}
              validation={{ required: "Phone is required" }}
            />
          </Col>

          <Col md={6}>
            <FormInput
              label={
                <small>
                  Password <span className="text-danger">*</span>
                </small>
              }
              name="password"
              type="password"
              register={register}
              errors={errors}
              validation={{
                required: "Password is required",
                minLength: { value: 8, message: "Password must be at least 8 characters" },
              }}
            />
          </Col>

          <Col md={6}>
            <FormInput
              label={
                <small>
                  Confirm Password <span className="text-danger">*</span>
                </small>
              }
              name="password_confirmation"
              type="password"
              register={register}
              errors={errors}
              validation={{
                required: "Password confirmation is required",
                validate: (value, formValues) =>
                  value === formValues.password || "Passwords do not match",
              }}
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

export default CreateUser;
