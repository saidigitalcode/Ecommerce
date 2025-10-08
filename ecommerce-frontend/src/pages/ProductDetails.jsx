import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, Button, Grid, Paper, Divider } from "@mui/material";
import api from "../api/api";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  if (!product) return <Typography>Loading...</Typography>;

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await api.delete(`/products/${id}`);
        alert("Product deleted successfully");
        navigate("/home");
      } catch (err) {
        console.error(err);
        alert("Failed to delete product");
      }
    }
  };

  const handleEdit = () => {
    navigate(`/edit-product/${id}`);
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, textAlign: "center" }}>
            <img
              src={product.image_url || "https://via.placeholder.com/400"}
              alt={product.name}
              style={{ maxWidth: "100%", borderRadius: 8 }}
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="h4" gutterBottom>{product.name}</Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Brand: {product.brand || "Generic"}
          </Typography>

          <Typography variant="h5" sx={{ my: 2, color: "primary.main" }}>
            ₹{product.price}
          </Typography>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body1" gutterBottom>
              {product.short_description || product.description}
            </Typography>
            <Divider sx={{ my: 1 }} />
            <Typography variant="body2" color="text.secondary">
              {product.description}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
            <Button variant="contained" color="primary">Add to Cart</Button>
            <Button variant="outlined" color="secondary">Buy Now</Button>
          </Box>

          {/* Admin Actions */}
          <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
            <Button variant="outlined" color="info" onClick={handleEdit}>
              Edit Product
            </Button>
            <Button variant="outlined" color="error" onClick={handleDelete}>
              Delete Product
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProductDetails;
