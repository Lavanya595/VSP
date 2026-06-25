export type UserRole = "EIC" | "HOD" | "COMMITTEE" | "ADMIN";

export type ProposalStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "HOD_CLEARED"
  | "HOD_REJECTED"
  | "COMMITTEE_APPROVED"
  | "COMMITTEE_REJECTED"
  | "WO_GENERATED";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  deptSect?: string;
}

export interface Proposal {
  id: string;
  expRefNo?: string;
  deptSect: string;
  notesheetNo: string;
  notesheetDate: string;
  workDesc: string;
  clasif1: string;
  clasif2: string;
  category: string;
  awardHistory: string;
  proposedPeriod: string;
  proposedValue: number;
  proposedAgency: string;
  prevYear1Period?: string;
  prevYear1Value?: number;
  prevYear1Agency?: string;
  prevYear2Period?: string;
  prevYear2Value?: number;
  prevYear2Agency?: string;
  prevYear3Period?: string;
  prevYear3Value?: number;
  prevYear3Agency?: string;
  justification: string;
  status: ProposalStatus;
  createdBy?: User;
  hodClearance?: {
    status: string;
    remarks?: string;
    clearedBy?: { name: string };
    clearedAt: string;
  };
  committeeApproval?: {
    status: string;
    recommendation: string;
    approvedBy?: { name: string };
    reportGenerated: boolean;
    approvedAt: string;
  };
  workOrders?: WorkOrder[];
  createdAt: string;
}

export interface WorkOrder {
  id: string;
  woNumber: string;
  proposalId: string;
  expRefNo: string;
  workDesc: string;
  value: number;
  agency: string;
  period: string;
  issuedDate: string;
  status: string;
  proposal?: Proposal;
}

export interface ProposalFormData {
  deptSect: string;
  notesheetNo: string;
  notesheetDate: string;
  workDesc: string;
  clasif1: string;
  clasif2: string;
  category: string;
  awardHistory: string;
  proposedPeriod: string;
  proposedValue: string;
  proposedAgency: string;
  prevYear1Period: string;
  prevYear1Value: string;
  prevYear1Agency: string;
  prevYear2Period: string;
  prevYear2Value: string;
  prevYear2Agency: string;
  prevYear3Period: string;
  prevYear3Value: string;
  prevYear3Agency: string;
  justification: string;
  submit?: boolean;
}
