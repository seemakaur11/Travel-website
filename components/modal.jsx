
import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import Modal from "react-bootstrap/Modal";
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import "../styles/DestinationModal.css";

function MydModalWithGrid(props) {
  const destination_object = {
    destination_1: {
      path: "/images/trip/destination_1.png",
      title: "Manali",
      selected: false
    },
    destination_2: {
      path: "/images/trip/destination_2.png",
      title: "Kasol",
      selected: false
    },
    destination_3: {
      path: "/images/trip/destination_3.png",
      title: "Leh-Ladakh",
      selected: false
    },
    destination_4: {
      path: "/images/trip/destination_6.png",
      title: "Spiti Valley",
      selected: false
    }
  };

  const [DestinationSelected, setDestinationSelected] =
    useState(destination_object);

  const selectedCount = Object.values(DestinationSelected).filter(
    (destination) => destination.selected
  ).length;

  function setDestinationBorder(key) {
    const NewState = {
      ...DestinationSelected,
      [key]: {
        ...DestinationSelected[key],
        selected: !DestinationSelected[key].selected
      }
    };

    setDestinationSelected(NewState);
    props.change(NewState[key].title);
  }

  return (
    <Modal
      {...props}
      size="lg"
      centered
      aria-labelledby="contained-modal-title-vcenter"
      className="destination-modal"
    >
      <Modal.Header closeButton>
        <div>
          <Modal.Title id="contained-modal-title-vcenter">
            Choose Your Destinations
          </Modal.Title>
          <p className="destination-subtitle">
            Select one or more places for your next adventure.
          </p>
        </div>
      </Modal.Header>

      <Modal.Body>
        <Container fluid>
          <div className="destination-selection-info">
            <span>Select Destinations</span>
            <span className="destination-count">
              {selectedCount} Selected
            </span>
          </div>

          <Row className="g-3">
            {Object.keys(DestinationSelected).map((key) => {
              const destination = DestinationSelected[key];

              return (
                <Col key={key} xs={6} md={3}>
                  <Card
                    onClick={() => setDestinationBorder(key)}
                    className={
                      destination.selected
                        ? "destination-card selected"
                        : "destination-card"
                    }
                    role="button"
                    tabIndex={0}
                    aria-pressed={destination.selected}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setDestinationBorder(key);
                      }
                    }}
                  >
                    {destination.selected && (
                      <div className="destination-check">
                        ✓
                      </div>
                    )}

                    <Card.Img
                      src={destination.path}
                      alt={destination.title}
                    />

                    <Card.Body>
                      <Card.Title>
                        {destination.title}
                      </Card.Title>

                      <span className="destination-status">
                        {destination.selected
                          ? "Selected"
                          : "Tap to select"}
                      </span>
                    </Card.Body>
                  </Card>
                </Col>
              );
            })}
          </Row>

          <div className="coming-soon-heading">
            <span>Coming Soon</span>
          </div>

          <Row className="g-3">
            <Col xs={6}>
              <Card className="coming-soon-card">
                <Card.Img
                  src="/images/trip/destination_4.png"
                  alt="Goa"
                />
                <Card.Body>
                  <Card.Title>Goa</Card.Title>
                  <span>Coming Soon</span>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={6}>
              <Card className="coming-soon-card">
                <Card.Img
                  src="/images/trip/destination_5.png"
                  alt="Rajasthan"
                />
                <Card.Body>
                  <Card.Title>Rajasthan</Card.Title>
                  <span>Coming Soon</span>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </Modal.Body>

      <Modal.Footer>
        <Button
          onClick={props.onHide}
          disabled={!props.selectCity}
          className="tripOne_inputone_btn"
          variant="success"
          size="md"
        >
          Save Destinations
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default MydModalWithGrid;
