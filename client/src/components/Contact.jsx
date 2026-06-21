import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

function Contact() {
const [formData, setFormData] = useState({
name: "",
email: "",
message: "",
});

const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value,
});
};

const handleSubmit = async (e) => {
e.preventDefault();

try {
  const response = await fetch(
    "http://localhost:5000/api/contact",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    }
  );

  const data = await response.json();

  alert(data.message);

  setFormData({
    name: "",
    email: "",
    message: "",
  });
} catch (error) {
  alert("Failed to send message");
}


};

return ( <section id="contact" className="contact"> <div className="contact-container"> <h2>Let's Connect</h2>
  
    <p>
      Interested in internships, collaboration,
      or discussing exciting projects?
    </p>

    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <textarea
        name="message"
        rows="5"
        placeholder="Write your message..."
        value={formData.message}
        onChange={handleChange}
        required
      />

      <button type="submit">
        <FaPaperPlane />
        Send Message
      </button>
    </form>
  </div>
</section>


);
}

export default Contact;
