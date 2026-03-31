import React from "react";
import { Form } from "react-bootstrap";

const Status = ({
    label,
    name,
    register,
    errors,
    options = [],
    validation = {},
    defaultValue = "",
    placeholder = "Select an option",
}) => {
    return (
        <Form.Group controlId={name}>
            <Form.Label>{label}</Form.Label>
            <Form.Select {...register(name, validation)} defaultValue={defaultValue}>
                {placeholder && <option value="">{placeholder}</option>}
                {options.map((option, index) => (
                    <option key={index} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </Form.Select>
            {errors[name] && (
                <Form.Text className="text-danger">{errors[name].message}</Form.Text>
            )}
        </Form.Group>
    );
};

export default Status;

