import React from 'react';
import { Link } from 'react-router-dom';

const plants = [
    { id: 'tulsi', name: 'Tulsi', scientificName: 'Ocimum tenuiflorum', description: 'The Queen of Herbs, revered for its medicinal properties.' },
    { id: 'aloe-vera', name: 'Aloe Vera', scientificName: 'Aloe barbadensis miller', description: 'Succulent plant species known for its soothing gel.' },
    { id: 'ashwagandha', name: 'Ashwagandha', scientificName: 'Withania somnifera', description: 'Ancient medicinal herb classified as an adaptogen.' },
];

export default function Home() {
    return (
        <div className="page-container home-page">
            <header className="hero">
                <div className="logo-container">
                    <h1 className="brand-title">Vana</h1>
                    <p className="brand-subtitle">Virtual Medicinal Garden</p>
                </div>
            </header>

            <main className="plant-grid">
                {plants.map((plant) => (
                    <Link to={`/plant/${plant.id}`} key={plant.id} className="plant-card">
                        <div className="card-content">
                            <h2>{plant.name}</h2>
                            <p className="scientific-name">{plant.scientificName}</p>
                            <p className="description">{plant.description}</p>
                        </div>
                        <div className="card-action">
                            <span>View 3D Model &rarr;</span>
                        </div>
                    </Link>
                ))}
            </main>
        </div>
    );
}
