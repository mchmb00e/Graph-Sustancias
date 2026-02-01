import { useMemo, useState, useEffect, useRef } from 'react';
import CytoscapeComponent from 'react-cytoscapejs';
import { getCleanData } from './utils/dataProccess';
import Title from './components/Title';

const FILTER_CONFIG = [
  { id: 1, label: 'Precaución', color: '#8BD450', textColor: '#fff' },
  { id: 2, label: 'Riesgo', color: '#F5A623', textColor: '#fff' },
  { id: 3, label: 'Alto Riesgo', color: '#FF4D4D', textColor: '#fff' },
  { id: 4, label: 'Muy Peligroso', color: '#8B0000', textColor: '#fff' }
];

const DrugGraph = () => {
  const [activeFilters, setActiveFilters] = useState([1, 2, 3, 4]);
  const { nodes, links } = useMemo(() => getCleanData(), []);
  
  const cyRef = useRef(null);
  // Guardamos el ID del primer nodo seleccionado
  const selectedNodeRef = useRef(null);

  const filteredLinks = useMemo(() => {
    return links.filter(link => activeFilters.includes(link.riskValue));
  }, [links, activeFilters]);

  const toggleFilter = (id) => {
    setActiveFilters(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
    // Al cambiar filtros, reseteamos la selección visual para evitar bugs
    resetVisuals();
  };

  // Función auxiliar para limpiar estilos
  const resetVisuals = () => {
    if (cyRef.current) {
      cyRef.current.elements().removeClass('faded');
      selectedNodeRef.current = null;
    }
  };

  // Interacción entre eventos
  useEffect(() => {
    const cy = cyRef.current;
    if (!cy) return;

    // Parche: duplicación de eventos
    cy.off('tap');

    // Evento: click en el fondo
    cy.on('tap', (evt) => {
      if (evt.target === cy) {
        resetVisuals();
      }
    });

    // Evento: click en un vertice
    cy.on('tap', 'node', (evt) => {
      const clickedNode = evt.target;
      const clickedNodeId = clickedNode.id();
      const firstNodeId = selectedNodeRef.current;

      // Caso: hay un vertice clickeado y se clickea un segundo vertice
      if (firstNodeId && firstNodeId !== clickedNodeId) {
        const firstNode = cy.getElementById(firstNodeId);
        
        const isConnected = clickedNode.edgesWith(firstNode).length > 0;

        if (isConnected) {
          cy.elements().addClass('faded');
          firstNode.removeClass('faded');
          clickedNode.removeClass('faded');
          firstNode.edgesWith(clickedNode).removeClass('faded');
          selectedNodeRef.current = null; 
          return;
        }
      }

      // Caso: primer click en vertice
      selectedNodeRef.current = clickedNodeId;
      cy.elements().addClass('faded');
      clickedNode.removeClass('faded');
      const neighborhood = clickedNode.neighborhood();
      neighborhood.removeClass('faded');
    });

  }, [filteredLinks]);


  // Elementos para el grafo
  const elements = [
    ...nodes.map(n => ({ data: { id: String(n.id), label: n.label } })),
    ...filteredLinks.map((l, i) => ({ 
        data: { 
            id: `edge-${l.source}-${l.target}`,
            source: String(l.source), 
            target: String(l.target), 
            color: l.color, 
            risk: l.riskValue 
        } 
    }))
  ];

  const stylesheet = [
    {
      selector: 'node',
      style: {
        'background-color': '#343a40',
        'label': 'data(label)',
        'color': '#212529',
        'text-valign': 'top',
        'text-margin-y': -10,
        'width': 20,
        'height': 20,
        'font-size': '12px',
        'font-weight': 'bold',
        'transition-property': 'background-color, line-color, target-arrow-color, opacity',
        'transition-duration': '0.3s'
      }
    },
    {
      selector: 'edge',
      style: {
        'width': 2,
        'curve-style': 'bezier',
        'opacity': 0.5,
        'transition-property': 'opacity',
        'transition-duration': '0.3s'
      }
    },
    {
      selector: 'edge[color]',
      style: {
        'line-color': 'data(color)',
        'target-arrow-color': 'data(color)'
      }
    },
    {
      selector: 'edge[risk = 4]', 
      style: {
        'width': 4,
        'opacity': 1,
        'z-index': 999
      }
    },
    {
      selector: '.faded',
      style: {
        'opacity': 0.1,
        'label': ''
      }
    },
    {
        selector: 'node:selected',
        style: {
            'border-width': 2,
            'border-color': '#007bff'
        }
    }
  ];

  return (
    <div className="container-lg py-4">
      <div className="card shadow-lg border-0">
        <div className="card-header bg-white border-bottom-0 pt-4 pb-0">
            <Title heading="h2" className="text-center fw-bold">Interacción entre sustancias</Title>
          <p className="text-center text-muted small">
            Selecciona los filtros o toca los nodos para explorar conexiones.
          </p>
        </div>

        <div className="card-body p-0 position-relative" style={{ height: '65vh' }}>
          <CytoscapeComponent 
            cy={(cy) => { cyRef.current = cy; }}
            elements={elements}
            style={{ width: '100%', height: '100%' }} 
            layout={{ 
                name: 'circle', 
                padding: 50,
                animate: false 
            }} 
            stylesheet={stylesheet}
            wheelSensitivity={0.2}
            minZoom={0.5}
            maxZoom={2}
          />
        </div>

        <div className="card-footer bg-white border-top-0 pb-4">
          <div className="d-flex justify-content-center flex-wrap gap-2">
            {FILTER_CONFIG.map((filter) => {
              const isActive = activeFilters.includes(filter.id);
              return (
                <button
                  key={filter.id}
                  onClick={() => toggleFilter(filter.id)}
                  className={`btn btn-sm rounded px-3 fw-bold transition-all`}
                  style={{
                    backgroundColor: isActive ? filter.color : 'transparent',
                    color: isActive ? filter.textColor : '#6c757d',
                    border: `2px solid ${isActive ? filter.color : '#dee2e6'}`,
                    opacity: isActive ? 1 : 0.7,
                    minWidth: '120px'
                  }}
                >
                  <span className="me-2" style={{
                    display: 'inline-block',
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    backgroundColor: isActive ? '#fff' : filter.color
                  }}></span>
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default DrugGraph;