import React from 'react';

function CategoriesSection() {
    const categories = [
        { name: 'Adventure', img: '/img/otw.jpg' },
        { name: 'Drama', img: '/img/princess.jpg' },
        { name: 'Action', img: '/img/stellarsword.jpg' },
        { name: 'Horror', img: '/img/pigpen.jpg' },
        { name: 'Historical', img: '/img/demonic.jpg' }
    ];

    return (
        <section className="categories">
            <div className="container">
                <h2 className="section-title">Jelajahi Beragam Kategori</h2>
                <h3 style={{ textAlign: 'center', marginBottom: '30px', color: '#c5781b' }}>
                    Pilihan Admin
                </h3>
                <div className="category-grid">
                    {categories.map((category, index) => (
                        <div key={index} className="category-card">
                            <img src={category.img} alt={category.name} />
                            <h3>{category.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default CategoriesSection;
