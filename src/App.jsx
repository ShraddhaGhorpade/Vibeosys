import React from 'react';
import { 
  Container, 
  CssBaseline, 
  AppBar, 
  Toolbar, 
  Typography, 
  Button,
  Box,
  Badge,
  IconButton
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ProductForm from './components/ProductForm';
import ProductTable from './components/ProductTable';
import ProductList from './components/ProductList';

const App = () => {
  const cartItemsCount = 3;
  const [activeTab, setActiveTab] = React.useState('list');

  return (
    <>
      <CssBaseline />
      
      {/* Header */}
      <AppBar 
        position="static" 
        color="default" 
        elevation={0} 
        sx={{ 
          borderBottom: '1px solid #e0e0e0',
          backgroundColor: 'white'
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          {/* Logo */}
          <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
            LOGO
          </Typography>
          
          {/* Navigation options  */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button 
              color="inherit"
              onClick={() => setActiveTab('list')}
              sx={{ fontWeight: activeTab === 'list' ? 'bold' : 'normal' }}
            >
              Product List
            </Button>
            <Button 
              color="inherit"
              onClick={() => setActiveTab('table')}
              sx={{ fontWeight: activeTab === 'table' ? 'bold' : 'normal' }}
            >
              Product Table
            </Button>
            <Button 
              color="inherit"
              onClick={() => setActiveTab('add')}
              sx={{ fontWeight: activeTab === 'add' ? 'bold' : 'normal' }}
            >
              Add Products
            </Button>
            
            <IconButton color="inherit" aria-label="cart">
              <Badge badgeContent={cartItemsCount} color="primary">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ my: 4 }}>
        {activeTab === 'list' ? (
          <ProductList /> 
        ) : activeTab === 'table' ? (
          <ProductTable /> 
        ) : (
          <ProductForm /> 
        )}
      </Container>
    </>
  );
};

export default App;