import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import { Link } from "react-router";
import { useSelector } from "react-redux";
import { RootState } from "../main";

const AppNavbar: React.FC = () => {
  const isAdmin = useSelector(
    (state: RootState) => state.auth.isAdministrator
  );

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="/">MyApp</Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse>

          <Nav className="me-auto">
            <Link to="/home">
              <Nav.Link>Home</Nav.Link>
            </Link>

            {isAdmin && (
                        <Link
                          to="/userManagement"
                          className="btn btn-outline-primary"
                        >
                          User Management
                        </Link>
                      )}
          </Nav>

          <Nav>
            <Nav.Link disabled>Angemeldet</Nav.Link>
            <Button variant="outline-light" size="sm">
              Logout
            </Button>
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
