import ProductScreen from './screens/productScreen';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeScreen from './screens/homeScreen';
import { Navbar, Container, Nav, Badge } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useContext } from 'react';
import { store } from './store';
import CartScreen from './screens/cartScreen';
import SignInScreen from './screens/singinScreen';

function App() {
      const {state} = useContext(store);
      const {cart} = state;
  return (
    <BrowserRouter>
      <div className="d-flex flex-column site-container">
        <header>
          <Navbar bg="dark" variant="dark">
            <Container>
              <LinkContainer to="/">
                <Navbar.Brand>skelbiu tik blogiau</Navbar.Brand>
              </LinkContainer>
              <Nav className="me-auto">
                <LinkContainer to="/cart">
                  <Nav.Link>
                    Cart
                    {cart.cartItems.length > 0 && (
                      <Badge pill bg="danger" className="ms-1">
                        {cart.cartItems.reduce((a, c) => a + c.quantity, 0)}
                      </Badge>
                    )}
                  </Nav.Link>
                </LinkContainer>
              </Nav>
            </Container>
          </Navbar>
        </header>
        <main> 
          <Container>
          <Routes>
            <Route path="/signin" element={<SignInScreen />} />
            <Route path="/cart" element={<CartScreen />} />
            <Route path="/products/:slug" element={<ProductScreen />} />
            <Route path="/" element={<HomeScreen />} />
          </Routes>
          </Container>
      </main>
      <footer className="text-center">
        <div className="footer-content">
          <div className="text-center">
            <p>&copy; 2026 skelbiu tik blogiau. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
    </BrowserRouter>
  );
}

export default App;