import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  return (
    <>
      <div className="container-fluid bg-breadcrumb">
        <div className="container text-center py-5" style={{ maxWidth: '900px' }}>
          <h3 className="text-white display-3 mb-4">About Us</h3>
          <ol className="breadcrumb justify-content-center text-white mb-0">
            <li className="breadcrumb-item"><Link to="/">Home</Link></li>
            <li className="breadcrumb-item active text-secondary">About</li>
          </ol>
        </div>
      </div>
      {/* અહીં about.html નો બાકીનો JSX code paste કર */}
    </>
  );
}

export default About;