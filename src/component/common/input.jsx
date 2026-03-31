import React from 'react';
import { Form } from 'react-bootstrap';

const FormInput = ({ label, name, placeholder, type = 'text', register, errors, validation }) => {
  return (
    <Form.Group controlId={name}>
      <Form.Label>{label}</Form.Label>
      <Form.Control
        type={type}
        placeholder={placeholder}
        {...register(name, validation)}
      />
      {errors[name] && (
        <Form.Text className="text-danger">
          {errors[name].message}
        </Form.Text>
      )}
    </Form.Group>
  );
};

export default FormInput;
