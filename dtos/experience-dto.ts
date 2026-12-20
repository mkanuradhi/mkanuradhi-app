import { ExperienceCategory } from "@/enums/experience-enums";
import { LocalizedString } from "@/types/locale.types";
import { VersionDto } from "./base-dto";
import DocumentStatus from "@/enums/document-status";
import { DatePrecision } from "@/enums/common-enums";

export interface CreateExperienceDto {
  category:     ExperienceCategory;
  
  position:     LocalizedString;
  organization: LocalizedString;
  context?:     LocalizedString;
  description:  LocalizedString;

  periodStart:  Date;
  periodEnd?:   Date;
  precision:    DatePrecision;
  ongoing:      boolean;

  sourceUrl?:   string;
  featured:     boolean;
}

export interface BulkCreateExperienceDto {
  items:  CreateExperienceDto[];
  dryRun: boolean;
}

export interface UpdateExperienceDto extends CreateExperienceDto, VersionDto {}

export interface ActivationExperienceDto {
  status: DocumentStatus;
}