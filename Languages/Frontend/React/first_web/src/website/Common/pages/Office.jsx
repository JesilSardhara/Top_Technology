import React from 'react';
import { Link } from 'react-router-dom';

function Office() {
  return (
    <>
      <div className="container-fluid bg-breadcrumb">
        <div className="container text-center py-5" style={{ maxWidth: '900px' }}>
          <h3 className="text-white display-3 mb-4">Our Offices</h3>
          <ol className="breadcrumb justify-content-center text-white mb-0">
            <li className="breadcrumb-item"><Link to="/">Home</Link></li>
            <li className="breadcrumb-item active text-secondary">Office</li>
          </ol>
        </div>
      </div>
      {/* અહીં office.html નો બાકીનો JSX code paste કર */}
    </>
  );
}

export default Office;