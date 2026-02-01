function Legend({
    className = ""
}) {
    return (
        <div className={`bg-white rounded shadow-sm border ${className}`} style={{ maxWidth: '200px', opacity: 0.9 }}>
            <h6 className="fw-bold mb-2">Niveles de Riesgo</h6>
            <ul className="list-unstyled mb-0 font-monospace small">
                <li className="mb-1">
                    <span className="badge rounded-pill me-2" style={{ backgroundColor: '#8B0000' }}>●</span>
                    Muy Peligroso
                </li>
                <li className="mb-1">
                    <span className="badge rounded-pill me-2" style={{ backgroundColor: '#FF4D4D' }}>●</span>
                    Alto Riesgo
                </li>
                <li className="mb-1">
                    <span className="badge rounded-pill me-2" style={{ backgroundColor: '#F5A623' }}>●</span>
                    Riesgo
                </li>
                <li>
                    <span className="badge rounded-pill me-2" style={{ backgroundColor: '#8BD450' }}>●</span>
                    Precaución
                </li>
            </ul>
        </div>
    );
}

export default Legend;