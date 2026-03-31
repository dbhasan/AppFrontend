import React from 'react';
import { Form } from 'react-bootstrap';

const FormSearch = ({ name, placeholder, type = 'text', value, handleSearch }) => {
    return (
        <Form.Group controlId={name}>
            <Form.Control
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={handleSearch}
            />
        </Form.Group>
    );
};

export default FormSearch;