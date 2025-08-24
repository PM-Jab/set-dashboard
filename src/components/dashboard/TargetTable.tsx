import { SetReportWithTarget } from "@/api/setApi";
interface TargetTableProps {
    data: SetReportWithTarget[];
}

const tableStyle: React.CSSProperties = {
    width: "100%",
    borderCollapse: "collapse",
    margin: "1rem 0",
    fontFamily: "Segoe UI, Arial, sans-serif",
    background: "#181a1b",
    boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
    color: "#e0e0e0",
};

const thStyle: React.CSSProperties = {
    background: "#23272a",
    color: "#f5f6fa",
    padding: "10px 12px",
    borderBottom: "2px solid #333",
    textAlign: "left",
    fontWeight: 600,
};

const tdStyle: React.CSSProperties = {
    padding: "10px 12px",
    borderBottom: "1px solid #23272a",
    color: "#e0e0e0",
};

const rowHoverStyle: React.CSSProperties = {
    transition: "background 0.2s",
};

const TargetTable = ({ data }: TargetTableProps) => {
    return (
        <div style={{ overflowX: "auto", background: "#181a1b" }}>
            <table style={tableStyle}>
                <thead>
                    <tr>
                        <th style={thStyle}>Symbol</th>
                        <th style={thStyle}>Low</th>
                        <th style={thStyle}>Low Date</th>
                        <th style={thStyle}>High</th>
                        <th style={thStyle}>High Date</th>
                        <th style={thStyle}>Target</th>
                        <th style={thStyle}>Latest Target Date</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, idx) => (
                        <tr
                            key={item.symbol}
                            style={{
                                ...rowHoverStyle,
                                background: idx % 2 === 0 ? "#23272a" : "#181a1b",
                            }}
                        >
                            <td style={tdStyle}>{item.symbol}</td>
                            <td style={tdStyle}>{item.low}</td>
                            <td style={tdStyle}>{item.lowDate}</td>
                            <td style={tdStyle}>{item.high}</td>
                            <td style={tdStyle}>{item.highDate}</td>
                            <td style={tdStyle}>{item.target}</td>
                            <td style={tdStyle}>{item.latestTargetDate}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TargetTable;
