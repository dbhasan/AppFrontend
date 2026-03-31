import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { useGlobalContext } from "../../context/useGlobalContext";

import { Col, Form, Row, Spinner } from "react-bootstrap";
import toast from "react-hot-toast";
import api from "../../config/axios";

import Modals from "../../component/common/modal";
import FormInput from "../../component/common/input";
import SubmitButton from "../../component/buttons/submit";
import StatusSelect from "../../component/common/selectStatus";
import { formatAndSelect } from "../../utils/selectOptions";

const EditUser = ({ singleData, roles }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
    watch,
  } = useForm({ mode: "onChange" });

  const password = watch("password");
  const [isLoading, setIsLoading] = useState(false);
  const { closeModal } = useGlobalContext();
  const queryClient = useQueryClient();

  // Load existing data
  useEffect(() => {
    if (singleData) {
      const selectedRole = formatAndSelect(roles, singleData.role_id);

      reset({
        role_id: selectedRole,
        name: singleData.name || "",
        email: singleData.email || "",
        phone: singleData.phone || "",
        status: singleData.status || "active",
        password: "",
        password_confirmation: "",
      });
    }
  }, [singleData, roles, reset]);

  // Submit
  const onSubmit = async (data) => {
    setIsLoading(true);

    const payload = {
      role_id: data.role_id.value,
      name: data.name,
      email: data.email,
      phone: data.phone,
      status: data.status,
    };

    // Only send password if filled
    if (data.password) {
      payload.password = data.password;
      payload.password_confirmation = data.password_confirmation;
    }

    try {
      const response = await api.put(
        `/user-update/${singleData.id}`,
        payload
      );

      if (response.data.status) {
        toast.success(response.data.message);
        queryClient.invalidateQueries(["users"]);
        closeModal("editUser");
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modals modalId="editUser" title="Edit User">
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row className="g-4">
          {/* Role */}
          <Col md={12}>
          <label className="label mb-2 fw-medium">Role Name</label>
          <div className="p-2 bg-light rounded border">
            {singleData?.role?.name ?? (
              <span className="text-muted">No Role Assigned</span>
            )}
          </div>
        </Col>


          {/* Name */}
          <Col md={12}>
            <FormInput
              label="Name *"
              name="name"
              register={register}
              errors={errors}
              validation={{ required: "Name is required" }}
            />
          </Col>

          {/* Email */}
          <Col md={12}>
            <FormInput
              label="Email *"
              name="email"
              type="email"
              register={register}
              errors={errors}
              validation={{
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address",
                },
              }}
            />
          </Col>

          {/* Phone */}
          <Col md={12}>
            <FormInput
              label="Phone *"
              name="phone"
              register={register}
              errors={errors}
              validation={{ required: "Phone is required" }}
            />
          </Col>

          {/* Password */}
          <Col md={6}>
            <FormInput
              label={<small>Update Password</small>}
              name="password"
              type="password"
              register={register}
              errors={errors}
              validation={{
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
              }}
            />
          </Col>

          {/* Confirm Password */}
          <Col md={6}>
            <FormInput
              label={<small>Confirm Password</small>}
              name="password_confirmation"
              type="password"
              register={register}
              errors={errors}
              validation={{
                validate: (value) =>
                  !password ||
                  value === password ||
                  "Passwords do not match",
              }}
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

          {/* Submit */}
          <Col md={12}>
            <SubmitButton
              disabled={isLoading}
              buttonText={
                isLoading ? (
                  <Spinner animation="border" size="sm" />
                ) : (
                  "Update User"
                )
              }
            />
          </Col>
        </Row>
      </Form>
    </Modals>
  );
};

export default EditUser;
