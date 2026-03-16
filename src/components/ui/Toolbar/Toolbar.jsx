export default function Toolbar({ activeTool, setActiveTool }) {

    const tools = [
        { id: "Length", label: "Линейка" },
        { id: "Angle", label: "Угол" },
        { id: "EllipticalRoi", label: "Эллипс" },
        { id: "RectangleRoi", label: "Прямоугольник" },
        { id: "FreehandRoi", label: "Контур" },
        { id: "Text", label: "Подпись" },

        { id: "Wwwc", label: "Контраст (WW/WC)" },
        { id: "Pan", label: "Pan" },
        { id: "Zoom", label: "Zoom" },
        { id: "Magnify", label: "Лупа" }
    ];

    return (
        <div
            style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                padding: 8,
                background: "#222",
                color: "#fff"
            }}
        >
            {tools.map((tool) => (
                <button
                    key={tool.id}
                    onClick={() => setActiveTool(tool.id)}
                    style={{
                        background: activeTool === tool.id ? "#555" : "#333",
                        color: "#fff",
                        border: "none",
                        padding: "6px 10px",
                        cursor: "pointer"
                    }}
                >
                    {tool.label}
                </button>
            ))}

            <button
                onClick={() => setActiveTool(null)}
                style={{
                    background: "#900",
                    color: "#fff",
                    border: "none",
                    padding: "6px 10px",
                    cursor: "pointer"
                }}
            >
                Сброс
            </button>
        </div>
    );
}