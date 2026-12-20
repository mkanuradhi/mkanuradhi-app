import { API_BASE_URL, EXPERIENCES_PATH, LOCALIZED_EXPERIENCES_PATH } from "@/constants/api-paths";
import { ActivationExperienceDto, BulkCreateExperienceDto, CreateExperienceDto, UpdateExperienceDto } from "@/dtos/experience-dto";
import DocumentStatus from "@/enums/document-status";
import { handleApiError } from "@/errors/api-error-handler";
import Experience, { BulkCreateExperienceResponse, LocalizedExperience } from "@/interfaces/i-experience";
import PaginatedResult from "@/interfaces/i-paginated-result";
import { buildHeaders } from "@/utils/common-utils";
import axios from "axios";

export const getLocalizedExperiences = async (lang: string, page: number, size: number): Promise<PaginatedResult<LocalizedExperience>> => {
  try {
    const response = await axios.get<PaginatedResult<LocalizedExperience>>(
      `${API_BASE_URL}${LOCALIZED_EXPERIENCES_PATH}`,
      { params: { lang, page, size } }
    );
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const getExperiences = async (page: number, size: number, token: string): Promise<PaginatedResult<Experience>> => {
  try {
    const response = await axios.get<PaginatedResult<Experience>>(
      `${API_BASE_URL}${EXPERIENCES_PATH}`,
      {
        ...buildHeaders(token),
        params: { page, size },
      }
    );
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const getExperienceById = async (experienceId: string, token: string): Promise<Experience> => {
  try {
    const response = await axios.get<Experience>(
      `${API_BASE_URL}${EXPERIENCES_PATH}/${experienceId}`,
      buildHeaders(token)
    );
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const createExperience = async (
  experienceDto: CreateExperienceDto,
  token: string
): Promise<Experience> => {
  try {
    const response = await axios.post<Experience>(
      `${API_BASE_URL}${EXPERIENCES_PATH}`,
      experienceDto,
      buildHeaders(token)
    );
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const createBulkExperiences = async (
  bulkCreateExperienceDto: BulkCreateExperienceDto,
  token: string
): Promise<BulkCreateExperienceResponse> => {
  try {
    const response = await axios.post<BulkCreateExperienceResponse>(
      `${API_BASE_URL}${EXPERIENCES_PATH}/bulk`,
      bulkCreateExperienceDto,
      buildHeaders(token)
    );
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const activateExperience = async (
  experienceId: string,
  token: string
): Promise<Experience> => {
  try {
    const activationDto: ActivationExperienceDto = { status: DocumentStatus.ACTIVE };
    const response = await axios.patch<Experience>(
      `${API_BASE_URL}${EXPERIENCES_PATH}/${experienceId}/toggle`,
      activationDto,
      buildHeaders(token)
    );
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const deactivateExperience = async (
  experienceId: string,
  token: string
): Promise<Experience> => {
  try {
    const activationDto: ActivationExperienceDto = { status: DocumentStatus.INACTIVE };
    const response = await axios.patch<Experience>(
      `${API_BASE_URL}${EXPERIENCES_PATH}/${experienceId}/toggle`,
      activationDto,
      buildHeaders(token)
    );
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const updateExperience = async (id: string, experienceDto: UpdateExperienceDto, token: string): Promise<Experience> => {
  try {
    const response = await axios.put<Experience>(
      `${API_BASE_URL}${EXPERIENCES_PATH}/${id}`,
      experienceDto,
      buildHeaders(token)
    );
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const deleteExperience = async (
  experienceId: string,
  token: string
): Promise<void> => {
  try {
    const response = await axios.delete(
      `${API_BASE_URL}${EXPERIENCES_PATH}/${experienceId}`,
      buildHeaders(token)
    );
    if (response.status !== 204) {
      throw new Error('Failed to delete experience');
    }
  } catch (error) {
    throw handleApiError(error);
  }
};
