import React from 'react';
import { 
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Divider
} from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

const ProductList = () => {
  const products = [
    { id: 1, name: 'Product 1', category: 'Category 1', price: 2300 },
    { id: 2, name: 'Product 2', category: 'Category 2', price: 2300 },
    { id: 3, name: 'Product 3', category: 'Category 2', price: 2300 },
    { id: 4, name: 'Product 4', category: 'Category 5', price: 2300 },
    { id: 5, name: 'Product 5', category: 'Category 1', price: 2300 },
    { id: 6, name: 'Product 6', category: 'Category 2', price: 2300 },
  ];

  const handleAddToCart = (productId) => {
    console.log(`Added product ${productId} to cart`);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
          Products
        </Typography>
        <Button variant="contained" color="primary">
          Add products
        </Button>
      </Box>

      <Typography variant="subtitle1" sx={{ mb: 3 }}>
        Add product to cart
      </Typography>

      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h6" component="h3">
                  {product.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {product.category}
                </Typography>
              </CardContent>
              <Divider />
              <CardActions sx={{ justifyContent: 'space-between', p: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  $ {product.price.toLocaleString()}
                </Typography>
                <Button 
                  size="small" 
                  variant="contained"
                  startIcon={<AddShoppingCartIcon />}
                  onClick={() => handleAddToCart(product.id)}
                >
                  Add
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductList;