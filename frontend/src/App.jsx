
import { useState } from 'react';
import './App.css';

// Main application component
function App() {

  const [showLogin, setShowLogin] = useState(false); // Controls Login form visibility
  const [showRegister, setShowRegister] = useState(false);// Registration form দেখানো বা লুকানোর নিয়ন্ত্রণ
  const [registerMessage, setRegisterMessage] = useState('');// Stores registration feedback message
  const [loginMessage, setLoginMessage] = useState(''); // Stores login feedback message 
  const [selectedService, setSelectedService] = useState(null);// Stores the selected service card 
  const [complaintMessage, setComplaintMessage] = useState(''); // Stores complaint submission feedback
  const [complaintStatus, setComplaintStatus] = useState('');// Stores the complaint message type 
  const [requestMessage, setRequestMessage] = useState('');// Stores service request submission feedback
  const [requestStatus, setRequestStatus] = useState('');// Stores service request message type

  // Stores details for each campus service
  const serviceDetails = {
    clubs: {
      title: 'Club & Student Organization Directory',
      description: 'Explore different clubs and student organizations on campus.',
      features: [
        'View available student clubs',
        'Learn about club activities',
        'Find club contact information',
      ],
    },

    events: {
      title: 'Campus Events & Activities',
      description: 'Discover upcoming events and activities organized on campus.',
      features: [
        'View upcoming campus events',
        'Explore event information',
        'Stay updated about activities',
      ],
    },

    support: {
      title: 'Student Support Services',
      description: 'Find helpful support services available for students.',
      features: [
        'Academic support',
        'Student guidance',
        'Available support information',
      ],
    },

    facilities: {
      title: 'Campus Facilities Directory',
      description: 'Find information about facilities and important places on campus.',
      features: [
        'Explore campus facilities',
        'Find facility information',
        'Learn about available services',
      ],
    },

    requests: {
      title: 'Campus Service Requests',
      description: 'Submit requests for different campus services.',
      features: [
        'Submit a service request',
        'View request information',
        'Track request progress',
      ],
    },

    complaints: {
      title: 'Campus Complaint Management',
      description: 'Report campus problems and follow up on complaints.',
      features: [
        'Report campus problems',
        'Submit a complaint',
        'Track complaint status',
      ],
    },
  };


  // Validates registration information and sends it to the backend
  const handleRegister = async (e) => {
    e.preventDefault();

    // Collect form data
    const formData = new FormData(e.target);

    const fullName = formData.get('fullName').trim();
    const email = formData.get('email').trim();
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');

    // Check password length
    if (password.length < 8) {
      setRegisterMessage('Password must be at least 8 characters.');
      return;
    }

    // Check whether passwords match
    if (password !== confirmPassword) {
      setRegisterMessage('Passwords do not match!');
      return;
    }

    try {
      // Send registration data to backend API
      const response = await fetch('http://localhost:3000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fullName,
          email,
          password
        })
      });

      // Read backend response
      const data = await response.json();

      // Show backend response message
      setRegisterMessage(data.message);

      // Clear form only after successful registration
      if (response.ok) {
        e.target.reset();
      }

    } catch (error) {
      // Handle connection errors
      console.error('Registration error:', error);
      setRegisterMessage('Unable to connect to the server.');
    }
  };



  // Validates login information and connects to backend
  const handleLogin = async (e) => {
    e.preventDefault();

    // Collect login form data
    const formData = new FormData(e.target);

    const email = formData.get('email').trim();
    const password = formData.get('password');

    // Check whether fields are empty
    if (!email || !password) {
      setLoginMessage('Please enter your email and password.');
      return;
    }

    try {
      // Send login information to backend API
      const response = await fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      // Read backend response
      const data = await response.json();

      // Display backend response message
      setLoginMessage(data.message);

      // Clear form after successful login
      if (response.ok) {
        e.target.reset();
      }

    } catch (error) {
      // Handle server connection errors
      console.error('Login error:', error);
      setLoginMessage('Unable to connect to the server.');
    }
  };


  // Sends complaint information to the backend
  const handleComplaintSubmit = async (e) => {
    e.preventDefault();

    // Collect complaint form data
    const formData = new FormData(e.target);

    const email = formData.get('email').trim();
    const category = formData.get('category');
    const title = formData.get('title').trim();
    const location = formData.get('location').trim();
    const description = formData.get('description').trim();

    try {
      // Send complaint data to backend
      const response = await fetch('http://localhost:3000/api/complaints', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          category,
          title,
          location,
          description
        })
      });

      // Read server response
      const data = await response.json();

      setComplaintMessage(data.message);
      setComplaintStatus(response.ok ? 'success' : 'error');

      // Reset form only after successful submission
      if (response.ok) {
        e.target.reset();
      }

    } catch (error) {
      console.error('Complaint submission error:', error);
      setComplaintMessage('Unable to connect to the server.');
      setComplaintStatus('error');
    }
  };



  // Sends service request information to the backend
  const handleRequestSubmit = async (e) => {
    e.preventDefault();

    // Collect service request form data
    const formData = new FormData(e.target);

    const email = formData.get('email').trim();
    const serviceType = formData.get('serviceType');
    const title = formData.get('title').trim();
    const location = formData.get('location').trim();
    const description = formData.get('description').trim();

    try {
      // Send request data to backend
      const response = await fetch(
        'http://localhost:3000/api/service-requests',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email,
            serviceType,
            title,
            location,
            description
          })
        }
      );

      // Read server response
      const data = await response.json();

      setRequestMessage(data.message);
      setRequestStatus(response.ok ? 'success' : 'error');

      // Reset form only after successful submission
      if (response.ok) {
        e.target.reset();
      }

    } catch (error) {
      console.error('Service request error:', error);
      setRequestMessage('Unable to connect to the server.');
      setRequestStatus('error');
    }
  };

  return (
    <div className="app">
      <nav className="navbar"> {/* Website Navigation Bar */}
        <h2 className="logo">CampusSheba</h2> {/* Website Logo */}

        {/* Navigation Links */}
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#clubs">Clubs</a>
          <a href="#events">Events</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Opens Login Form */}
        <button
          className="login-btn"
          onClick={() => setShowLogin(true)}
        >
          Login
        </button>

        {/* Registration form খোলার বাটন */}
        <button
          className="login-btn"
          onClick={() => setShowRegister(true)}
        >
          Register
        </button>
      </nav>

      {/* Main Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">YOUR CAMPUS, ONE PLATFORM</p>

          <h1>
            Everything Your Campus Needs,
            <span> In One Place.</span>
          </h1>

          <p className="hero-description">
            Explore campus services, discover clubs and events,
            submit complaints and track your service requests
            through one simple platform.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="primary-btn">
              Explore Services
            </a>

            <a href="#complaint-form" className="secondary-btn">
              Report a Problem
            </a>
          </div>
        </div>
      </section>

      {/* Displays Campus Services */}
      <section className="services" id="services">
        <h2>Explore Campus Services</h2>
        <p>Find everything you need for your campus life.</p>

        {/* Campus Service Cards */}
        <div className="service-grid">
          {/* Club Information */}
          <div
            className="service-card"
            onClick={() => setSelectedService('clubs')}
            role="button"
            tabIndex={0}
          >
            <h3>Club Directory</h3>
            <p>Discover campus clubs and student organizations.</p>
          </div>

          {/* Campus Event Information */}
          <div className="service-card"
            onClick={() => setSelectedService('events')}
            role="button"
            tabIndex={0}
          >
            <h3>Campus Events</h3>
            <p>Stay updated with upcoming campus activities.</p>
          </div>

          {/* Student Support Information */}
          <div
            className="service-card"
            id="support"
            onClick={() => setSelectedService('support')}
            role="button"
            tabIndex={0}
          >
            <h3>Student Support</h3>
            <p>Find helpful student support services.</p>
          </div>

          {/* Campus Facilities Information */}
          <div
            className="service-card"
            id="facilities"
            onClick={() => setSelectedService('facilities')}
            role="button"
            tabIndex={0}
          >
            <h3>Campus Facilities</h3>
            <p>Explore available campus facilities.</p>
          </div>

          {/* Online Service Requests */}
          <div
            className="service-card"
            id="requests"
            onClick={() => setSelectedService('requests')}
            role="button"
            tabIndex={0}
          >
            <h3>Service Requests</h3>
            <p>Request campus services online.</p>
          </div>

          {/* Complaint Management */}
          <div className="service-card"
            id="complaint"
            onClick={() => setSelectedService('complaints')}
            role="button"
            tabIndex={0}
          >
            <h3>Complaint Management</h3>
            <p>Submit complaints and track their progress.</p>
          </div>
        </div>
      </section>

      {/* Club Directory Section */}
      <section className="club-section" id="clubs">
        <div className="section-heading">
          <h2>Our Campus Clubs</h2>
          <p>Explore student clubs and discover your interests.</p>
        </div>

        <div className="extra-card-grid">

          <div className="extra-card">
            <h3>Programming Club</h3>
            <p>Learn programming, coding and software development.</p>
          </div>

          <div className="extra-card">
            <h3>Robotics Club</h3>
            <p>Explore robotics, automation and innovative technology.</p>
          </div>

          <div className="extra-card">
            <h3>Debating Club</h3>
            <p>Improve communication, public speaking and critical thinking.</p>
          </div>

          <div className="extra-card">
            <h3>Cultural Club</h3>
            <p>Celebrate culture through music, dance and creative activities.</p>
          </div>

          <div className="extra-card">
            <h3>Photography Club</h3>
            <p>Develop photography skills and share creative ideas.</p>
          </div>

          <div className="extra-card">
            <h3>Sports Club</h3>
            <p>Participate in sports, fitness and campus competitions.</p>
          </div>

        </div>
      </section>


      {/* Campus Events Section */}
      <section className="event-section" id="events">
        <div className="section-heading">
          <h2>Upcoming Campus Events</h2>
          <p>Discover exciting activities and events on campus.</p>
        </div>

        <div className="extra-card-grid">

          <div className="extra-card">
            <span className="event-date">15 January 2027</span>
            <h3>Programming Contest</h3>
            <p>Test your coding and problem-solving skills.</p>
            <small>Venue: Computer Lab</small>
          </div>

          <div className="extra-card">
            <span className="event-date">22 January 2027</span>
            <h3>Technology Fest</h3>
            <p>Explore innovative projects and new technologies.</p>
            <small>Venue: University Auditorium</small>
          </div>

          <div className="extra-card">
            <span className="event-date">05 February 2027</span>
            <h3>Cultural Night</h3>
            <p>Enjoy music, dance and cultural performances.</p>
            <small>Venue: Main Campus</small>
          </div>

          <div className="extra-card">
            <span className="event-date">12 February 2027</span>
            <h3>Debate Competition</h3>
            <p>Share ideas and demonstrate debating skills.</p>
            <small>Venue: Seminar Room</small>
          </div>

          <div className="extra-card">
            <span className="event-date">20 February 2027</span>
            <h3>Sports Tournament</h3>
            <p>Participate in exciting campus sports activities.</p>
            <small>Venue: University Playground</small>
          </div>

          <div className="extra-card">
            <span className="event-date">25 February 2027</span>
            <h3>Photography Exhibition</h3>
            <p>Showcase creative photographs and visual stories.</p>
            <small>Venue: Campus Gallery</small>
          </div>

        </div>
      </section>

      {/* Student Login Form */}
      {showLogin && (
        <div className="login-overlay">
          <div className="login-box">
            <button
              className="close-btn"
              onClick={() => setShowLogin(false)}
            >
              ×
            </button>

            <h2>Welcome Back!</h2>
            <p>Login to your CampusSheba account.</p>

            {/* Handles login form submission */}
            <form onSubmit={handleLogin}>

              {/* Email Input */}
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />

              {/* Password Input */}
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                required
              />

              {/* Displays login feedback message */}
              {loginMessage && (
                <p className="form-message">
                  {loginMessage}
                </p>
              )}

              {/* Login Submit Button */}
              <button type="submit" className="primary-btn">
                Login
              </button>

            </form>
          </div>
        </div>
      )}
      {/* Student Registration Form */}
      {showRegister && (
        <div className="login-overlay">
          <div className="login-box">

            {/* Form বন্ধ করার বাটন */}
            <button
              className="close-btn"
              onClick={() => setShowRegister(false)}
            >
              ×
            </button>

            <h2>Student Registration</h2>
            <p>Create your CampusSheba account.</p>

            {/* Handles registration form submission */}
            <form onSubmit={handleRegister}>

              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
              />

              <input
                type="text"
                name="studentId"
                placeholder="Student ID"
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Create Password"
                minLength="8"
                required
              />

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                minLength="8"
                required
              />
              {/* Displays registration validation message */}
              {registerMessage && (
                <p className="form-message">
                  {registerMessage}
                </p>
              )}

              <button type="submit" className="primary-btn">
                Register
              </button>

            </form>
          </div>
        </div>
      )}

      {/* Service Details Modal */}
      {selectedService && (
        <div className="service-modal-overlay">
          <div className="service-modal">

            {/* Modal close button */}
            <button
              className="service-modal-close"
              onClick={() => setSelectedService(null)}
            >
              &times;
            </button>

            {/* Selected service title */}
            <h2>{serviceDetails[selectedService].title}</h2>

            {/* Service description */}
            <p>{serviceDetails[selectedService].description}</p>

            {/* List of service features */}
            <ul>
              {serviceDetails[selectedService].features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>

            {/* Go to service request form */}
            {selectedService === 'requests' && (
              <a
                href="#request-form"
                className="service-request-link"
                onClick={() => setSelectedService(null)}
              >
                Request Service
              </a>
            )}

            {/* Close modal */}
            <button
              className="service-close-btn"
              onClick={() => setSelectedService(null)}
            >
              Close
            </button>

          </div>
        </div>
      )}

      {/* Complaint Form Section */}
      <section className="complaint-section" id="complaint-form">

        {/* Section heading */}
        <div className="complaint-heading">
          <h2>Report a Campus Problem</h2>
          <p>
            Help us improve our campus by reporting any problems or issues.
          </p>
        </div>

        {/* Complaint form */}
        <form
          className="complaint-form"
          onSubmit={handleComplaintSubmit}
        >

          {/* Student information */}
          <div className="form-row">

            <div className="form-group">
              <label htmlFor="studentName">Student Name</label>
              <input
                type="text"
                id="studentName"
                name="studentName"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="studentId">Student ID</label>
              <input
                type="text"
                id="studentId"
                name="studentId"
                placeholder="Enter your student ID"
                required
              />
            </div>

            {/* Student Email */}
            <div className="form-group">
              <label htmlFor="email">Registered Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your registered email"
                required
              />
            </div>

          </div>

          {/* Complaint category */}
          <div className="form-group">
            <label htmlFor="category">Complaint Category</label>

            <select
              id="category"
              name="category"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Select a category
              </option>

              <option value="Infrastructure">
                Infrastructure
              </option>

              <option value="Cleanliness">
                Cleanliness
              </option>

              <option value="Electricity">
                Electricity
              </option>

              <option value="Internet">
                Internet
              </option>

              <option value="Water Supply">
                Water Supply
              </option>

              <option value="Other">
                Other
              </option>
            </select>
          </div>

          {/* Complaint title */}
          <div className="form-group">
            <label htmlFor="title">Complaint Title</label>

            <input
              type="text"
              id="title"
              name="title"
              placeholder="Write a short complaint title"
              required
            />
          </div>

          {/* Complaint location */}
          <div className="form-group">
            <label htmlFor="location">Location</label>

            <input
              type="text"
              id="location"
              name="location"
              placeholder="Where is the problem?"
              required
            />
          </div>

          {/* Complaint description */}
          <div className="form-group">
            <label htmlFor="description">Description</label>

            <textarea
              id="description"
              name="description"
              rows="5"
              placeholder="Describe the problem in detail..."
              required
            />
          </div>

          {/* Submission feedback */}
          {complaintMessage && (
            <div className={`complaint-message ${complaintStatus}`}>
              {complaintMessage}
            </div>
          )}

          {/* Submit button */}
          <button type="submit" className="complaint-submit-btn">
            Submit Complaint
          </button>

        </form>
      </section>

      {/* Service Request Form Section */}
      <section className="request-section" id="request-form">

        {/* Section heading */}
        <div className="request-heading">
          <h2>Request a Campus Service</h2>
          <p>
            Submit a request for campus services and assistance.
          </p>
        </div>

        {/* Service request form */}
        <form
          className="request-form"
          onSubmit={handleRequestSubmit}
        >

          {/* Student information */}
          <div className="request-form-row">

            <div className="request-form-group">
              <label htmlFor="requestStudentName">
                Student Name
              </label>

              <input
                type="text"
                id="requestStudentName"
                name="studentName"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="request-form-group">
              <label htmlFor="requestStudentId">
                Student ID
              </label>

              <input
                type="text"
                id="requestStudentId"
                name="studentId"
                placeholder="Enter your student ID"
                required
              />
            </div>


            {/* Student Email */}
            <div className="request-form-group">
              <label htmlFor="requestEmail">
                Registered Email
              </label>

              <input
                type="email"
                id="requestEmail"
                name="email"
                placeholder="Enter your registered email"
                required
              />
            </div>

          </div>

          {/* Service selection */}
          <div className="request-form-group">
            <label htmlFor="serviceType">
              Service Type
            </label>

            <select
              id="serviceType"
              name="serviceType"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select a service
              </option>

              <option value="IT Support">
                IT Support
              </option>

              <option value="Classroom Maintenance">
                Classroom Maintenance
              </option>

              <option value="Laboratory Support">
                Laboratory Support
              </option>

              <option value="Library Service">
                Library Service
              </option>

              <option value="Cleaning Service">
                Cleaning Service
              </option>

              <option value="Equipment Request">
                Equipment Request
              </option>

              <option value="Other">
                Other
              </option>
            </select>
          </div>

          {/* Request title */}
          <div className="request-form-group">
            <label htmlFor="requestTitle">
              Request Title
            </label>

            <input
              type="text"
              id="requestTitle"
              name="title"
              placeholder="Write a short request title"
              required
            />
          </div>

          {/* Service location */}
          <div className="request-form-group">
            <label htmlFor="requestLocation">
              Location
            </label>

            <input
              type="text"
              id="requestLocation"
              name="location"
              placeholder="Enter the campus location"
              required
            />
          </div>

          {/* Request description */}
          <div className="request-form-group">
            <label htmlFor="requestDescription">
              Request Description
            </label>

            <textarea
              id="requestDescription"
              name="description"
              rows="5"
              placeholder="Explain what service you need..."
              required
            />
          </div>

          {/* Submission feedback */}
          {requestMessage && (
            <div className={`request-message ${requestStatus}`}>
              {requestMessage}
            </div>
          )}

          {/* Submit button */}
          <button
            type="submit"
            className="request-submit-btn"
          >
            Submit Service Request
          </button>

        </form>
      </section>

      {/* Website Footer */}
      <footer id="contact">
        <h2>CampusSheba</h2>
        <p>Your Campus, One Platform.</p>
        <p>© 2026 CampusSheba. All rights reserved.</p>
      </footer>
    </div>
  );
}

// Export component for main.jsx
export default App;
