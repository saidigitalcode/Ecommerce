import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";
import api from "../api/api";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  if (!product) return <Typography>Loading...</Typography>;

  return (
    <Box>
      <img
        src={product.image_url || "https://via.placeholder.com/400"}
        alt={product.name}
        width="400"
      />
      <Typography variant="h4">{product.name}</Typography>
      <Typography>{product.description}</Typography>
      <Typography variant="h6" sx={{ my: 2 }}>₹{product.price}</Typography>
      <Button variant="contained" color="primary">Add to Cart</Button>
    </Box>
  );
};

export default ProductDetails;
