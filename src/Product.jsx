import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
export default function Product(){
    return(
        <div>
            <Navbar bg="primary" varient="dark">
                <Container>
                    <Navbar.Brand>MY STORE</Navbar.Brand>
                    <Nav>
                        <Nav.Link href="#">Home</Nav.Link>
                        <Nav.Link href="#">Products</Nav.Link>
                        <Nav.Link href="#">Contact</Nav.Link>
                    </Nav>
                </Container>
            </Navbar>
            <Container className="mt-4">
            <div className="d-flex justify-content-center gap-4 flex-wrap">
                <Card style={{width:"18rem"}}>
                    <Card.Img
                    varient="top"
                    src= "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
                    alt="Red Sports Sheo"/>
                    <Card.Body>
                        <Card.Title>Sports Shoes</Card.Title>
                        <Card.Text>Comfortable and stylish sports shoes for everyday use.</Card.Text>
                        <h5>₹1,499</h5>
                        <Button>Buy Now</Button>
                    </Card.Body>
                </Card>
                 <Card style={{width:"18rem"}}>
                    <Card.Img
                    varient="top"
                    src= "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
                    alt="Red Sports Sheo"/>
                    <Card.Body>
                        <Card.Title>Sports Shoes</Card.Title>
                        <Card.Text>Comfortable and stylish sports shoes for everyday use.</Card.Text>
                        <h5>₹1,499</h5>
                        <Button varient="primary">Buy Now</Button>
                    </Card.Body>
                </Card>
                </div>
            </Container>
        </div>
    );
}