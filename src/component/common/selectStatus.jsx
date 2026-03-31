import React from 'react';
import { Form } from 'react-bootstrap';

const StatusSelect = ({ label, name, register, errors, validation = {}, }) => {
  return (
    <Form.Group controlId={name}>
      <Form.Label>{label}</Form.Label>
      <Form.Select
        {...register(name, validation)}
      >
        <option value="Active">{`Active`}</option>
        <option value="Inactive">{`Inactive`}</option>

      </Form.Select>
      {errors[name] && (
        <Form.Text className="text-danger">
          {errors[name].message}
        </Form.Text>
      )}
    </Form.Group>
  );
};

export default StatusSelect;
