import React from "react";
import "bootstrap/dist/css/bootstrap.min.css"
import "./App.css";



// ===== No-Props Components (given) =====
function Avatar() {
  return (
    <img
      className="avatar"
      src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png"
      alt="Pikachu"
      width="100"
      height="100"
    />
  );
}

const user = {
  name: "Prof. Oak",
  age: 66,
  occupation: "Pokemon Researcher"
}

function Name() {
  return <h1 className="bg-primary">{user.name}</h1>;
}

function JobTitle() {
  return <h2>{user.occupation}</h2>;
}

// ===== Exercises (students write these!) =====
// TODO: Write an AboutMe component (no props)
// TODO: Write an Education component (no props)
// TODO: Write a Footer component (no props)

// TODO: Write an ExperienceItem component (with props: role, company, years)
// TODO: Write a SkillItem component (with props: name)
// TODO: Write a ContactEmail component (with props: email)



// function OfficePhone({phone}) {
//   return <p> Office Phone: {phone}</p>;
// }
// function HomePhone({phone}) {
//   return <p> Home Phone: {phone}</p>;
// }
// function MobilePhone({phone}) {
//   return <p> Mobile Phone: {phone}</p>;
// }

// ===== Provided ContactPhone (example with props) =====
function ContactPhone({ phone, kindOfPhone }) {
  return <p> {kindOfPhone} Phone: {phone}</p>;
}

function Section({ children }) {
  return (
    <div className="container bg-danger">
      <h2>Section:</h2>
      {children}
    </div>
  )
}

function Card({ children }) {
  return (
    <div className="card">
      <div className="card-body">
        {children}
      </div>
    </div>
  );
}

// ===== Main App =====
export default function App() {
  return (
    <>
      {/* Header */}
      <Avatar />
      <Name />
      <JobTitle />
      {/* Contact */}
      <Section>
        <h3>Contact</h3>
        <ContactPhone phone="(555)-123-POKE" kindOfPhone="Home" />
        <ContactPhone phone="(555)-555-POKE" kindOfPhone="Mobile" />
        <ContactPhone phone="(555)-888-POKE" kindOfPhone="Office" />
      </Section>
      {/* Footer */}
      <Card>
        <p>Hello From a card</p>
      </Card>
      <Card>
        <p>Hello From another card</p>
      </Card>
    </>
  );
}
