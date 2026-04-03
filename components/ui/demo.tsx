import React, { useState } from 'react';
import { AdvancedMap, MapMarker } from "@/components/ui/interactive-map";

export default function MapDemo() {
  const [markers] = useState<MapMarker[]>([
    {
      id: 1,
      position: [-36.8071347, -73.0753143],
      color: 'yellow',
      size: 'large',
      popup: {
        title: 'Hidrosa S.A.',
        content: 'Mencía de los Nidos 235, Concepción, Chile. Expertos en Hidráulica.',
        image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800'
      }
    },
    {
      id: 2,
      position: [-36.82, -73.05],
      color: 'blue',
      size: 'medium',
      popup: {
        title: 'Puerto de Concepción',
        content: 'Zona logística clave.',
        image: 'https://images.unsplash.com/photo-1520630831675-927181c06803?auto=format&fit=crop&q=80&w=800'
      }
    }
  ]);

  const polygons = [
    {
      id: 1,
      positions: [
        [-36.80, -73.07],
        [-36.81, -73.08],
        [-36.81, -73.06]
      ],
      style: { color: '#FACC15', weight: 2, fillOpacity: 0.2 }
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-white">Ubicación Estratégica</h1>
        <p className="text-gray-400 text-lg">Encuentre nuestra planta de producción y oficinas centrales en el corazón industrial de Concepción.</p>
      </div>
      
      <AdvancedMap
        center={[-36.8071347, -73.0753143]}
        zoom={14}
        markers={markers}
        polygons={polygons}
        enableClustering={true}
        enableSearch={true}
        enableControls={true}
        className="rounded-3xl shadow-yellow-500/10"
        style={{ height: '700px', width: '100%' }}
      />
    </div>
  );
}
