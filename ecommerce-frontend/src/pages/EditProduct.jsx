import React, { useEffect, useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image_url: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setForm(res.data));
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      await api.put(`/products/${id}`, form);
      navigate(`/product/${id}`);
    } catch (err) {
      console.error(err);
      setError("Failed to update product");
    }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: "auto", mt: 10, p: 4, boxShadow: 3, borderRadius: 2 }}>
      <Typography variant="h4" gutterBottom>Edit Product</Typography>

      {error && <Typography color="error">{error}</Typography>}

      <TextField label="Name" name="name" fullWidth margin="normal" value={form.name} onChange={handleChange} />
      <TextField label="Price" name="price" type="number" fullWidth margin="normal" value={form.price} onChange={handleChange} />
      <TextField label="Description" name="description" fullWidth margin="normal" value={form.description} onChange={handleChange} />
      <TextField label="Image URL" name="image_url" fullWidth margin="normal" value={form.image_url} onChange={handleChange} />

      <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={handleSubmit}>Update Product</Button>
    </Box>
  );
};

export default EditProduct;
