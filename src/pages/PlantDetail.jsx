import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Plant3DViewer from '../components/Plant3DViewer';
import ARLauncher from '../components/ARLauncher';

import tulsiModel from '../assets/Tulsi.glb';
import aloeModel from '../assets/aloe_vera.glb';
import ashwagandhaModel from '../assets/ashwagandha.glb';

const plantsData = {
    'tulsi': {
        name: 'Tulsi',
        scientificName: 'Ocimum tenuiflorum',
        description: 'Tulsi is revered as "The Queen of Herbs" in Ayurveda. It promotes longevity and is used for respiratory ailments.',
        benefits: ['Stress Relief', 'Immunity Booster', 'Respiratory Health'],
        color: '#4ade80',
        intensity: 1.5,
        model: tulsiModel
    },
    'aloe-vera': {
        name: 'Aloe Vera',
        scientificName: 'Aloe barbadensis miller',
        description: 'A succulent plant species that stores water in its leaves. It is widely used in cosmetics and alternative medicine.',
        benefits: ['Skin Care', 'Digestive Aid', 'Wound Healing'],
        color: '#86efac',
        intensity: 1,
        model: aloeModel
    },
    'ashwagandha': {
        name: 'Ashwagandha',
        scientificName: 'Withania somnifera',
        description: 'One of the most important herbs in Ayurveda, used for millennia to relieve stress, increase energy levels, and improve concentration.',
        benefits: ['Reduces Anxiety', 'Improves Sleep', 'Boosts Cognitive Function'],
        color: '#fca5a5',
        intensity: 1.2,
        model: ashwagandhaModel
    },
};

export default function PlantDetail() {
    const { id } = useParams();
    const plant = plantsData[id];

    if (!plant) {
        return (
            <div className="page-container error-page">
                <h1>Plant Not Found</h1>
                <Link to="/" className="back-link">Return to Garden</Link>
            </div>
        );
    }

    return (
        <div className="page-container detail-page">
            <Link to="/" className="back-button">&larr; Back</Link>

            <div className="detail-layout">
                <section className="model-section">
                    <div className="model-wrapper">
                        {/* Pass actual GLB URL when available, otherwise null triggering placeholder */}
                        <Plant3DViewer modelUrl={plant.model} intensity={plant.intensity} />
                        <ARLauncher modelUrl={plant.model} />
                    </div>
                </section>

                <section className="info-section">
                    <h1 className="plant-title">{plant.name}</h1>
                    <p className="scientific-name-detail">{plant.scientificName}</p>

                    <div className="description-box">
                        <p>{plant.description}</p>
                    </div>

                    <div className="benefits-list">
                        <h3>Key Benefits</h3>
                        <ul>
                            {plant.benefits.map((benefit, index) => (
                                <li key={index}>{benefit}</li>
                            ))}
                        </ul>
                    </div>
                </section>
            </div>
        </div>
    );
}
