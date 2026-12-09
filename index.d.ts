export interface StateLegalBenchmark {
  code: string;
  state: string;
  slug: string;
  capital: string;
  courtSystemName: string;
  smallClaimsLimit: string;
  writtenContractSolYears: number;
  depositReturnDays: string;
  nonPaymentNoticeDays: string;
  recordingOfficeTitle: string;
  deedWitnessRule: string;
  willWitnessCount: number;
  dmvTransferDays: number;
  ronAuthorized: boolean;
  medicalPrivacyStatute: string;
  debtCollectionAct: string;
  legislatureSourceUrl: string | null;
}

export const data: StateLegalBenchmark[];
export function getStateBenchmarks(codeOrSlug: string): StateLegalBenchmark | null;
export function getRecordingOffice(codeOrSlug: string): string | null;
export function getAllStateBenchmarks(): StateLegalBenchmark[];
