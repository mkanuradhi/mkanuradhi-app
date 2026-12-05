import DocumentStatus from "../enums/document-status";
import { ExperienceCategory } from "@/enums/experience-enums";
import { LocalizedString } from "@/types/locale.types";
import AppUser from "./i-app-user";
import { DatePrecision } from "@/enums/common-enums";

interface Experience {
  id: string;

  category: ExperienceCategory;

  position:     LocalizedString;
  organization: LocalizedString;
  context?:     LocalizedString; // department, committee, event, award...
  description?: LocalizedString;

  periodStart:  Date;
  periodEnd?:   Date;
  precision:    DatePrecision;
  ongoing:      boolean; // shows "Present"

  sourceUrl?:   string;
  featured:     boolean;

  status: DocumentStatus;
  deleted: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: AppUser;
  updatedBy?: AppUser;
  v: number;
}

export interface LocalizedExperience {
  id:            string;
  category: ExperienceCategory;

  position:     string;
  organization: string;
  context?:     string;
  description?: string;

  periodStart:  Date;
  periodStartFormatted: string;
  periodEnd?:   Date;
  periodEndFormatted?: string;
  precision:    DatePrecision;
  ongoing:      boolean;

  sourceUrl?:   string;
  featured:     boolean;
}

export interface BulkExperienceResult {
  index:   number; // position in the uploaded array (0-based)
  status:  'created' | 'skipped' | 'failed';
  reason?: string;
}

export interface BulkCreateExperienceResponse {
  dryRun: boolean;
  created: number;
  skipped: number;
  failed: number;
  results: BulkExperienceResult[];
}

export default Experience;