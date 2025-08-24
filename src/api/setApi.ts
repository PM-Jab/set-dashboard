

import axios from 'axios';

export interface GenerateSETReportWithTargetReq {
    startDate: string;
    endDate: string;
    symbols: string[];
    targetPercentage: number;
    rangeOfTolerance: number;
}

export interface SetReportWithTarget {
    symbol: string;
    low: number;
    lowDate: string;    
    high: number;
    highDate: string;
    target: number;
    latestTargetDate: string;
}

export interface GenerateSETReportWithTargetResp {
    code: string;
    message: string;
    data: SetReportWithTarget[];
}

export async function GenerateSETReportWithTarget(req: GenerateSETReportWithTargetReq): Promise<GenerateSETReportWithTargetResp> {
    console.log("Request: ", req);
    try {
        const resp = await axios.post<any>('http://localhost:8080/set-report', req);
        console.log("resp: ", resp.data)
        return resp.data;
    } catch (error: any) {
        throw new Error(`Failed to generate report: ${error.message}`);
    }   
}