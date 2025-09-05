import React from 'react'
import { Container, Row, Col, Form, Button } from 'react-bootstrap';

function Feed() {
  const heroStyle = {
    justifyContent: 'center',
    color: 'BLACK',
    textAlign: 'center',
  };

  return (
    <div style={heroStyle}>
      
      <Container>
        <h1>well come</h1>
      
        <h3>Order from anywhere. Cancel anytime.</h3>
        <p>Enter your email to create or restart your membership.</p>
        <Form className="d-flex justify-content-center">
          <Form.Control type="email" placeholder="Email address" className="w-50 me-2" />
          <Button variant="danger" size="lg">Get Started</Button>
        </Form>
      </Container>
    </div>
  )
}

export default Feed
