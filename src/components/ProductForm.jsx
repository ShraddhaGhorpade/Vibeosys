import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addProduct } from '../Reduxx/actions/productActions';
import { TextField, Button, Box, Typography, MenuItem, Paper } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

const ProductForm = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    expiryDate: null,
    cost: ''
  });
  const [errors, setErrors] = useState({
    name: false,
    category: false,
    expiryDate: false,
    cost: false
  });

  const categories = ['Finished', 'Semi-finished', 'Raw material'];

  const validateForm = () => {
    const newErrors = {
      name: !/^[a-zA-Z0-9 ]+$/.test(formData.name),
      category: !formData.category,
      expiryDate: !formData.expiryDate || formData.expiryDate < new Date(),
      cost: !/^\d+(\.\d{1,2})?$/.test(formData.cost)
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDateChange = (date) => {
    setFormData(prev => ({
      ...prev,
      expiryDate: date
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const product = {
        ...formData,
        id: Date.now(),
        cost: parseFloat(formData.cost).toFixed(2)
      };
      dispatch(addProduct(product));
      setFormData({
        name: '',
        category: '',
        expiryDate: null,
        cost: ''
      });
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      category: '',
      expiryDate: null,
      cost: ''
    });
    setErrors({
      name: false,
      category: false,
      expiryDate: false,
      cost: false
    });
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
      <Typography variant="h5" gutterBottom>
        Add new product
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Name of product"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          helperText={errors.name ? 'Alpha numeric only with space allowed' : ''}
          margin="normal"
        />

        <TextField
          select
          fullWidth
          label="Category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          error={errors.category}
          helperText={errors.category ? 'Please select a category' : ''}
          margin="normal"
        >
          {categories.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>

        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DatePicker
            label="Expiry date"
            value={formData.expiryDate}
            onChange={handleDateChange}
            minDate={new Date()}
            renderInput={(params) => (
              <TextField
                {...params}
                fullWidth
                margin="normal"
                error={errors.expiryDate}
                helperText={errors.expiryDate ? 'Only future date allowed' : ''}
              />
            )}
          />
        </LocalizationProvider>

        <TextField
          fullWidth
          label="Product cost"
          name="cost"
          type="number"
          value={formData.cost}
          onChange={handleChange}
          error={errors.cost}
          helperText={errors.cost ? 'Only numbers with decimals allowed' : ''}
          margin="normal"
          InputProps={{
            startAdornment: '$',
          }}
        />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
          <Button variant="outlined" onClick={handleReset}>
            Reset
          </Button>
          <Button type="submit" variant="contained" color="primary">
            Save
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default ProductForm;