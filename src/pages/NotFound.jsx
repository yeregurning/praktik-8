// File: src/pages/NotFound.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="page not-found-page">
            <div className="not-found-content">
                <h1>404</h1>
                <h2>Oops! Halaman Tidak Ditemukan</h2>
                <p>Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.</p>
                
                <div className="action-buttons">
                    <button onClick={() => navigate(-1)} className="btn btn-primary">
                        Go Back
                    </button>
                    <Link to="/" className="btn btn-secondary">
                        Go Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NotFound;