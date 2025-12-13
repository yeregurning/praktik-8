// File: src/pages/ProductDetail.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Data produk dummy
    const products = [
        { id: 1, name: 'Laptop', price: 12000000, category: 'Electronics', description: 'Laptop gaming dengan performa tinggi' },
        { id: 2, name: 'Smartphone', price: 5000000, category: 'Electronics', description: 'Smartphone dengan kamera terbaik' },
        { id: 3, name: 'Headphones', price: 800000, category: 'Electronics', description: 'Headphone dengan noise cancellation' },
        { id: 4, name: 'Book', price: 150000, category: 'Education', description: 'Buku tentang React dan web development' },
        { id: 5, name: 'Desk Lamp', price: 300000, category: 'Home', description: 'Lampu meja dengan pengaturan kecerahan' },
    ];

    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return (
            <div className="page product-detail">
                <h1>Product Not Found</h1>
                <p>Product dengan ID {id} tidak ditemukan</p>
                <button onClick={() => navigate('/products')} className="btn btn-primary">
                    Kembali ke Products
                </button>
            </div>
        );
    }

    return (
        <div className="page product-detail">
            <h1>&#128717;&#65039; {product.name}</h1>
            
            <div className="product-info">
                <p><strong>Price:</strong> Rp {product.price.toLocaleString('id-ID')}</p>
                <p><strong>Category:</strong> {product.category}</p>
                <p><strong>Description:</strong> {product.description}</p>
                <p><strong>Product ID:</strong> {product.id}</p>
            </div>

            <div className="product-actions">
                <button onClick={() => navigate('/products')} className="btn btn-secondary">
                    Kembali ke Products
                </button>
                <button onClick={() => navigate(-1)} className="btn btn-primary">
                    Go Back
                </button>
                <button onClick={() => navigate('/')} className="btn btn-primary">
                    Home
                </button>
            </div>
        </div>
    );
};

export default ProductDetail;