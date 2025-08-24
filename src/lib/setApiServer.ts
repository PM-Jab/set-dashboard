
import { GenerateSETReportWithTarget } from "@/api/setApi";

interface GenerateReportParams {
    startDate: string;
    endDate: string;
    symbols: string[];
    targetPercentage: number;
    rangeOfTolerance: number;
}

export const GenerateReport = async ({
    startDate,
    endDate,
    symbols,
    targetPercentage,
    rangeOfTolerance,
}: GenerateReportParams) => {
    console.log("call api 2")
    console.log("params: ", { startDate, endDate, symbols, targetPercentage, rangeOfTolerance })
    const response = await GenerateSETReportWithTarget({
            startDate,
            endDate,
            symbols,
            targetPercentage,
            rangeOfTolerance,
        });
    return response;
};