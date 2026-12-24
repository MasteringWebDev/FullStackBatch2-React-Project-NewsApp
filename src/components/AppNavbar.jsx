import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button'
import logo from '../assets/logo.png'
import { NavLink } from 'react-router'

const newsCategories = ["Breaking", "Business", "Crime", "Domestic", "Education", "Entertainment", "Environment", "Food", "Health", "Lifestyle", "Other", "Politics", "Science", "Sports", "Technology", "Top", "Tourism", "World"]

function AppNavbar() {
  return (
    <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand as={NavLink} to='/'>
          <img
            alt=""
            src={logo}
            width="30"
            height="30"
            className="d-inline-block align-top"
          />{' '}
          InstantNews
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <NavDropdown title="Categories" id="collapsible-nav-dropdown">
              {newsCategories.map((cat, index) => (
                <NavDropdown.Item as={NavLink} to={`/categories/${cat.toLowerCase()}`} key={index}>
                  {cat}
                </NavDropdown.Item>
              ))}
            </NavDropdown>
          </Nav>
          <Nav>
            <Nav.Link as={NavLink} to="/subscribe">
              <Button variant="primary" size='sm'>Subscribe</Button>
            </Nav.Link>
            <Nav.Link as={NavLink} to="/login">
              Login
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;