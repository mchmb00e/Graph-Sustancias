// Vertices
const labels = [ 'Marihuana', 'LSD', 'Hongos', 'Cafeína', 'MDMA (Éxtasis)', 'Ketamina', 'Alcohol', 'Cocaína', 'Popper', 'Viagra', '2CB', 'Heroína', 'Benzodiacepina', 'DMT', 'Mescalina', 'Anfetamina', 'Metanfetamina'];

// Matriz de matcheo
const M = [
    [0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 2, 2, 2, 2, 3, 3],
    [2, 0, 2, 2, 2, 2, 2, 3, 3, 3, 2, 1, 2, 2, 2, 3, 3],
    [2, 2, 0, 2, 2, 2, 2, 3, 1, 1, 2, 1, 2, 2, 2, 3, 3],
    [2, 2, 2, 0, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3],
    [2, 2, 2, 3, 0, 2, 3, 1, 1, 3, 2, 4, 2, 2, 2, 2, 2],
    [2, 2, 2, 3, 2, 0, 4, 1, 2, 2, 2, 4, 3, 2, 2, 3, 3],
    [2, 2, 2, 3, 3, 4, 0, 1, 1, 1, 2, 4, 4, 2, 2, 3, 3],
    [2, 3, 3, 3, 1, 1, 1, 0, 4, 3, 3, 4, 2, 3, 3, 3, 3],
    [2, 3, 1, 3, 1, 2, 1, 4, 0, 3, 3, 3, 3, 3, 3, 2, 2],
    [2, 3, 1, 3, 3, 2, 1, 3, 3, 0, 3, 4, 4, 3, 3, 4, 4],
    [3, 2, 2, 2, 2, 2, 2, 3, 3, 3, 0, 1, 2, 2, 3, 3, 3],
    [2, 1, 1, 2, 4, 4, 4, 4, 3, 4, 1, 0, 4, 1, 1, 4, 4],
    [2, 2, 2, 2, 2, 3, 4, 2, 3, 4, 2, 4, 0, 2, 2, 2, 2],
    [2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 2, 1, 2, 0, 2, 3, 3],
    [2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 1, 2, 2, 0, 3, 3],
    [3, 3, 3, 3, 2, 3, 3, 3, 2, 4, 3, 4, 2, 3, 3, 0, 1],
    [3, 3, 3, 3, 2, 3, 3, 3, 2, 4, 3, 4, 2, 3, 3, 1, 0]
];

// Normalización de datos
export const getCleanData = () => {
    const riskMeta = {
        1: { label: "Precaución", color: "#8BD450" },
        2: { label: "Riesgo", color: "#F5A623" },
        3: { label: "Alto Riesgo", color: "#FF4D4D" },
        4: { label: "Muy Peligroso", color: "#8B0000" }
    };

    const nodes = labels.map((label, index) => ({
        id: index,
        label: label
    }));

    const links = [];
    // Creación de aristas
    for (let i = 0; i < M.length; i++) {
        for (let j = i + 1; j < M[i].length; j++) {
            const riskValue = M[i][j];

            if (riskValue > 0) {
                links.push({
                    source: i,
                    target: j,
                    riskValue: riskValue,
                    label: riskMeta[riskValue]?.label || "Desconocido",
                    color: riskMeta[riskValue]?.color || "#ccc"
                });
            }
        }
    }

    return { nodes, links };
};