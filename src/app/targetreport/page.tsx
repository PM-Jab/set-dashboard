"use client";

import { useState } from "react";
import TargetTable from "@/components/dashboard/TargetTable";
import { SetReportWithTarget } from "@/api/setApi";
import { GenerateReport } from "@/lib/setApiServer";

const targetreport = () => {
    const [symbols, setSymbols] = useState<string[]>(["TOP", "KTC", "CPALL"]);
    const [targetPercentage, setTargetPercentage] = useState(50);
    const [rangeOfTolerance, setRangeOfTolerance] = useState(5);
    const [startDate, setStartDate] = useState("2022-01-01");
    const [endDate, setEndDate] = useState("2025-08-22");
    const [loading, setLoading] = useState(false);
    const [reportData, setReportData] = useState<SetReportWithTarget[]>([]);

    const callGenerateReport = async () => {
        setLoading(true);
        try {
            const response = await GenerateReport({
                startDate,
                endDate,
                symbols,
                targetPercentage,
                rangeOfTolerance,
            });
            setReportData(response.data);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-8">
            <section className="bg-gray-500 shadow-md rounded-lg p-8 mb-8 w-full max-w-xl">
                <h2 className="text-2xl font-semibold mb-6 text-center">Target Report Generator</h2>
                <div className="grid grid-cols-1 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Symbols (comma separated):</label>
                        <input
                            type="text"
                            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
                            placeholder="Enter symbols"
                            value={symbols.join(", ")}
                            onChange={(e) =>
                                setSymbols(e.target.value.split(",").map((s) => s.trim()))
                            }
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Target Percentage:</label>
                        <input
                            type="number"
                            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
                            placeholder="Enter target percentage"
                            value={targetPercentage}
                            onChange={(e) => setTargetPercentage(Number(e.target.value))}
                            min={0}
                            max={100}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Range of Tolerance:</label>
                        <input
                            type="number"
                            step="0.01"
                            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
                            placeholder="Enter range of tolerance"
                            value={rangeOfTolerance}
                            onChange={(e) => setRangeOfTolerance(Number(e.target.value))}
                            min={0}
                            max={1}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Start Date:</label>
                        <input
                            type="date"
                            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">End Date:</label>
                        <input
                            type="date"
                            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                    </div>
                    <button
                        className="mt-4 w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition"
                        onClick={callGenerateReport}
                        disabled={loading}
                    >
                        {loading ? "Generating..." : "Generate Report"}
                    </button>
                </div>
            </section>

            <section className="w-full max-w-4xl">
                {loading ? (
                    <div className="text-center text-gray-500">Loading report...</div>
                ) : reportData === undefined || reportData.length === 0 ? (
                    <p className="text-center text-gray-500">No report data available</p>
                ) : (
                    <TargetTable data={reportData} />
                )}
            </section>
        </div>
    );
};

export default targetreport;
