import { Card } from "react-bootstrap"

function Player({ name, team, nationality, jerseyNumber, age, imageUrl }) {
  return (
    <Card style={{ width: "18rem", margin: "10px" }}>
      <Card.Img variant="top" src={imageUrl} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <b>Team:</b> {team} <br />
          <b>Nationality:</b> {nationality} <br />
          <b>Jersey:</b> {jerseyNumber} <br />
          <b>Age:</b> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  )
}

Player.defaultProps = {
  name: "Unknown Player",
  team: "No Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/150"
}

export default Player