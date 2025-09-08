import { useState } from "react";
import "./Contact.css";
import { Button } from "react-bootstrap";

function Contact() {
  const [name, setName] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const url = "http://localhost:3000/contact";

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, fullName, email, subject, message }),
      });

      if (response.ok) {
        alert("Submitted Successfully !");
      } else {
        alert("Submitting Failed X");
      }
      setName("");
      setFullName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (error) {
      alert("Something went wrong. Please try again later.");
    }
  };

  return (
    <>
      <div className="whole-page">
        <h1>Say Hello !</h1>
        <div className="contact-page">
          <form onSubmit={handleSubmit}>
            <div className="inputs">
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="First Name"
                required
              />
              <input
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Full Name"
                required
              />
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email Address"
                required
              />
              <input
                type="text"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                placeholder="Subject of Message"
                required
              />
              <textarea
                rows="10"
                cols="60"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Type your message here..."
                required
              ></textarea>
              <Button type="submit">Submit</Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Contact;
