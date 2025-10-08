import React, { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

const AddProduct = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image_url: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setError("");
    if (!form.name || !form.price || !form.description || !form.image_url) {
      setError("All fields are required");
      return;
    }

    try {
      await api.post("/products", form);
      navigate("/home");
    } catch (err) {
      console.error(err);
      setError("Failed to add product");
    }
  };

  return (
    <Box
      sx={{
        maxWidth: 500,
        mx: "auto",
        mt: 10,
        p: 4,
        boxShadow: 3,
        borderRadius: 2,
        textAlign: "center",
      }}
    >
      <Typography variant="h4" gutterBottom>
        Add Product
      </Typography>

      {error && (
        <Typography color="error" sx={{ mb: 2 }}>
          {error}
        </Typography>
      )}

      <TextField
        label="Product Name"
        name="name"
        fullWidth
        margin="normal"
        onChange={handleChange}
      />
      <TextField
        label="Price"
        name="price"
        type="number"
        fullWidth
        margin="normal"
        onChange={handleChange}
      />
      <TextField
        label="Description"
        name="description"
        fullWidth
        margin="normal"
        onChange={handleChange}
      />
      <TextField
        label="Image URL"
        name="image_url"
        fullWidth
        margin="normal"
        onChange={handleChange}
      />

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
        onClick={handleSubmit}
      >
        Save Product
      </Button>
    </Box>
  );
};

export default AddProduct;
