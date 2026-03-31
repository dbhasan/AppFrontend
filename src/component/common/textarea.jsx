import React from 'react';
import { Form } from 'react-bootstrap';

const TextArea = ({ label, name, placeholder, register, errors, validation }) => {
  return (
    <Form.Group controlId={name}>
      <Form.Label>{label}</Form.Label>
      <Form.Control 
        as="textarea" 
        rows={3} 
        placeholder={placeholder} 
        {...register(name, validation)}
        isInvalid={!!errors[name]} 
      />
      {errors[name] && (
        <Form.Control.Feedback type="invalid">
          {errors[name].message}
        </Form.Control.Feedback>
      )}
    </Form.Group>
  );
};

export default TextArea;
