import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface JobLoanApplication {
    applicantName: string;
    loanAmount: bigint;
    employmentInfo: string;
    principalId: Principal;
    contactDetails: string;
}
export interface BusinessLoanApplication {
    loanAmount: bigint;
    businessName: string;
    businessType: string;
    revenueDetails: string;
    principalId: Principal;
}
export interface backendInterface {
    checkCreditScore(income: bigint, debt: bigint, jobHistory: string): Promise<bigint>;
    getBusinessLoanApplications(): Promise<Array<BusinessLoanApplication>>;
    getJobLoanApplications(): Promise<Array<JobLoanApplication>>;
    submitBusinessLoanApplication(businessName: string, businessType: string, revenueDetails: string, loanAmount: bigint): Promise<void>;
    submitJobLoanApplication(applicantName: string, contactDetails: string, employmentInfo: string, loanAmount: bigint): Promise<void>;
}
