import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useQuery, useMutation } from "@tanstack/react-query";
import api from "../../config/axios";
import { Spinner } from "react-bootstrap";
import FormInput from "../../component/common/input";
import toast from "react-hot-toast";

const PasswardSetting = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
  } = useForm();

  // Fetch logged-in user info
  const { data: user, isLoading: isUserLoading } = useQuery({
    queryKey: ["user-auth"],
    queryFn: async () => {
      const res = await api.get("/get-user-by-auth");
      return res.data.data;
    },
  });

  useEffect(() => {
    if (user) {
      reset({}); // no need to prefill passwords
    }
  }, [user, reset]);

  // Password update mutation
  const mutation = useMutation({
    mutationFn: async (formData) => api.post("/update-password", formData),
    onSuccess: (res) => {
      if (res.data.success) {
        toast.success(res.data.message);
        reset();
      } else {
        toast.error(res.data.message || "Failed to update password");
      }
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Error occurred");
    },
  });

  const onSubmit = (formData) => {
    mutation.mutate({
      current_password: formData.current_password,
      password: formData.password,
      password_confirmation: formData.password_confirmation,
    });
  };

  if (isUserLoading) return <Spinner animation="border" />;

  return (
    <div className="card border-0">
      <div className="d-flex justify-content-between bg-success-subtle px-4 pt-3">
        <div className="pagetitle">
          <h1>User Profile Settings</h1>
        </div>
      </div>

      <div className="card-body">
        {/* Profile Info */}
        <div className="row g-4 align-items-center border-0 mb-4">
          <div className="col-md-1 text-start image-col">
            <img
              src="https://bootdey.com/img/Content/avatar/avatar7.png"
              alt="Profile"
              className="img-fluid shadow-sm"
              style={{ width: "120px", height: "120px", objectFit: "cover" }}
            />
          </div>
          <div className="col-md-11">
            <h5 className="fw-bold text-primary">{user?.name || "User Name"}</h5>
            <p className="mb-1">
              <i className="bi bi-telephone-fill me-2"></i>
              {user?.phone || "Phone"}
            </p>
            <p className="mb-1">
              <i className="bi bi-envelope-fill me-2"></i>
              {user?.email || "Email"}
            </p>
            <p className="mb-1">
              <i className="bi bi-geo-alt-fill me-2"></i>
              {user?.address || "Address"}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="pt-3 w-50">
          <ul className="nav nav-tabs nav-tabs-bordered">
            <li className="nav-item">
              <button
                className="nav-link active"
                data-bs-toggle="tab"
                data-bs-target="#profile-overview"
              >
                Overview
              </button>
            </li>
            <li className="nav-item">
              <button
                className="nav-link"
                data-bs-toggle="tab"
                data-bs-target="#profile-change-password"
              >
                Change Password
              </button>
            </li>
          </ul>

          <div className="tab-content">
            {/* Overview Tab */}
            <div
              className="tab-pane fade show active profile-overview"
              id="profile-overview"
            >
              <div className="row pt-4 px-3 py-3">
                <div className="col-lg-3 col-md-4 label">Full Name</div>
                <div className="col-lg-9 col-md-8 text-secondary">
                  {user?.name || "User Name"}
                </div>
              </div>
              <div className="row px-3 py-3">
                <div className="col-lg-3 col-md-4 label">Email</div>
                <div className="col-lg-9 col-md-8 text-secondary">{user?.email || "Email"}</div>
              </div>
              <div className="row px-3 py-3">
                <div className="col-lg-3 col-md-4 label">Phone</div>
                <div className="col-lg-9 col-md-8 text-secondary">{user?.phone || "Phone"}</div>
              </div>
            </div>

            {/* Change Password Tab */}
            <div className="tab-pane fade pt-3" id="profile-change-password">
              <form className="row g-3 p-3" onSubmit={handleSubmit(onSubmit)}>
                {/* Current Password */}
                <div className="row mb-3">
                  <label className="col-md-4 col-lg-3 col-form-label mt-4">
                    Current Password <span className="text-danger">*</span>
                  </label>
                  <div className="col-md-8 col-lg-9">
                    <FormInput
                      name="current_password"
                      type="password"
                      register={register}
                      errors={errors}
                      validation={{
                        required: "Current password is required",
                        minLength: { value: 8, message: "Minimum 8 characters" },
                      }}
                    />
                  </div>
                </div>

                {/* New Password */}
                <div className="row mb-3">
                  <label className="col-md-4 col-lg-3 col-form-label mt-4">
                    New Password <span className="text-danger">*</span>
                  </label>
                  <div className="col-md-8 col-lg-9">
                    <FormInput
                      name="password"
                      type="password"
                      register={register}
                      errors={errors}
                      validation={{
                        required: "New password is required",
                        minLength: { value: 8, message: "Minimum 8 characters" },
                        pattern: {
                          value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])/,
                          message:
                            "Password must contain uppercase, lowercase, number, and special character",
                        },
                      }}
                    />
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="row mb-3">
                  <label className="col-md-4 col-lg-3 col-form-label mt-4">
                    Confirm Password <span className="text-danger">*</span>
                  </label>
                  <div className="col-md-8 col-lg-9">
                    <FormInput
                      name="password_confirmation"
                      type="password"
                      register={register}
                      errors={errors}
                      validation={{
                        required: "Please confirm your new password",
                        validate: (value, formValues) =>
                          value === watch("password") || "Passwords do not match",
                      }}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="text-center">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={mutation.isLoading}
                  >
                    {mutation.isLoading ? (
                      <Spinner animation="border" size="sm" />
                    ) : (
                      "Change Password"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswardSetting;
