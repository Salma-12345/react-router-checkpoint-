import React, { useState } from 'react'
import {Modal, Button, Form, Col, Row} from 'react-bootstrap'
import Stars from './Stars.jsx'

const Add = ({show, handleClose, addMovie}) => {
  const [newMovie, setNewMovie] = useState({
    title: '',
    main_img: '',
    description: '',
    duration: '',
    genre: '',
    rate: 1,
  });
  const [validated, setValidated] = useState(false);
  const [newRate, setNewRate] = useState(1);

  const onStarClick = (nextValue) => {
    setNewMovie({ ...newMovie, rate: nextValue });
    setNewRate(nextValue);
  };

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }
    setValidated(true);
  };

  const handleChange = (event) => {
    setNewMovie({...newMovie, [event.target.name]: event.target.value});
  }; 
  return (
    <div>
      <Modal show={show} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Add New Movie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <Row className="mb-3">
              <Form.Group as={Col} md="6" controlId="validationTitle">
                <Form.Label>Title</Form.Label>
                <Form.Control
                  required
                  type="text"
                  placeholder="Enter movie title"
                  onChange={handleChange}
                  name="title"
                />
                <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
              </Form.Group>
              
              <Form.Group as={Col} md="6" controlId="validationImageUrl">
                <Form.Label>Image URL</Form.Label>
                <Form.Control
                  required
                  type="url"
                  placeholder="Enter image URL"
                  onChange={handleChange}
                  name="main_img"
                />
                <Form.Control.Feedback type="invalid">
                  Please provide a valid image URL.
                </Form.Control.Feedback>
              </Form.Group>
            </Row>

            <Form.Group className="mb-3" controlId="validationDescription">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                required
                placeholder="Enter movie description"
                onChange={handleChange}
                name="description"
              />
              <Form.Control.Feedback type="invalid">
                Please provide a description.
              </Form.Control.Feedback>
            </Form.Group>

            <Row className="mb-3">
              <Form.Group as={Col} md="4" controlId="validationDuration">
                <Form.Label>Duration</Form.Label>
                <Form.Control
                  required
                  type="text"
                  placeholder="e.g., 120 min"
                  onChange={handleChange}
                  name="duration"
                />
                <Form.Control.Feedback type="invalid">
                  Please enter duration.
                </Form.Control.Feedback>
              </Form.Group>
              
              <Form.Group as={Col} md="4" controlId="validationGenre">
                <Form.Label>Genre</Form.Label>
                <Form.Control
                  required
                  type="text"
                  placeholder="e.g., Thriller"
                  onChange={handleChange}
                  name="genre"
                />
                <Form.Control.Feedback type="invalid">
                  Please choose a genre.
                </Form.Control.Feedback>
              </Form.Group>
              
              <Form.Group as={Col} md="4" controlId="validationRating">
                <Form.Label>Rating</Form.Label>
                <Stars
                  count={5}
                  value={newRate}
                  onChange={onStarClick}
                  size={24}
                  activeColor="#ffd700"
                  ariaLabel="movie rating"
                />
                <Form.Control.Feedback type="invalid">
                  Please select a rating.
                </Form.Control.Feedback>
              </Form.Group>
            </Row>

            <Form.Group className="mb-3">
              <Form.Check
                required
                label="Agree to terms and conditions"
                feedback="You must agree before submitting."
                feedbackType="invalid"
              />
            </Form.Group>
            
            <div className="text-center">
              <Button type="submit" variant="primary">
                Add Movie
              </Button>
            </div>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={()=> {addMovie(newMovie); handleClose()}}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default Add