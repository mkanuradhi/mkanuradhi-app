import { getExperienceRoutes } from "@/constants/revalidation-routes";
import { BulkCreateExperienceDto, CreateExperienceDto, UpdateExperienceDto } from "@/dtos/experience-dto";
import DocumentStatus from "@/enums/document-status";
import { ApiError } from "@/errors/api-error";
import Experience, { BulkCreateExperienceResponse, LocalizedExperience } from "@/interfaces/i-experience";
import PaginatedResult from "@/interfaces/i-paginated-result";
import { triggerRevalidation } from "@/services/common-service";
import { activateExperience, createBulkExperiences, createExperience, deactivateExperience, deleteExperience, getExperienceById, getExperiences, getLocalizedExperiences, updateExperience } from "@/services/experience-service";
import { useAuth } from "@clerk/nextjs";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const EXPERIENCE_QUERY_KEY  = 'experience';
const EXPERIENCES_QUERY_KEY = 'experiences';
const LOCALIZED_EXPERIENCES_QUERY_KEY = 'localized_experiences';

// ── Queries ───────────────────────────────────────────────────────────────────
export const useLocalizedExperiencesQuery = (
  lang: string,
  page: number,
  size: number,
  initialExperiences?: PaginatedResult<LocalizedExperience>
) => {
  return useQuery<PaginatedResult<LocalizedExperience>, ApiError>({
    queryKey:             [LOCALIZED_EXPERIENCES_QUERY_KEY, lang, page, size],
    queryFn:              () => getLocalizedExperiences(lang, page, size),
    initialData:          initialExperiences,
    initialDataUpdatedAt: Date.now(),
    staleTime:            15_000,
    placeholderData:      (prevData) => prevData ?? {
      items: [],
      pagination: { totalCount: 0, totalPages: 1, currentPage: page, currentPageSize: 0 },
    },
    refetchOnWindowFocus: false,
  });
};

export const useExperiencesQuery = (
  page: number,
  size: number,
  initialExperiences?: PaginatedResult<Experience>
) => {
  const { getToken } = useAuth();

  return useQuery<PaginatedResult<Experience>, ApiError>({
    queryKey:             [EXPERIENCES_QUERY_KEY, page, size],
    queryFn:   async () => {
      const token = (await getToken()) ?? '';
      return getExperiences(page, size, token);
    },
    initialData:          initialExperiences,
    initialDataUpdatedAt: Date.now(),
    staleTime:            15_000,
    placeholderData:      (prevData) => prevData ?? {
      items: [],
      pagination: { totalCount: 0, totalPages: 1, currentPage: page, currentPageSize: 0 },
    },
    refetchOnWindowFocus: false,
  });
};

export const useExperienceByIdQuery = (experienceId: string) => {
  const { getToken } = useAuth();

  return useQuery<Experience, ApiError>({
    queryKey:             [EXPERIENCE_QUERY_KEY, experienceId],
    queryFn:   async () => {
      const token = (await getToken()) ?? '';
      return getExperienceById(experienceId, token);
    },
    refetchOnWindowFocus: false,
  });
};

// ── Mutations ─────────────────────────────────────────────────────────────────

export const useCreateBulkExperiencesMutation = () => {
  const queryClient = useQueryClient();
  const { getToken } = useAuth();

  return useMutation<BulkCreateExperienceResponse, ApiError, BulkCreateExperienceDto>({
    mutationFn: async (bulkCreateExperienceDto: BulkCreateExperienceDto) => {
      const token = (await getToken()) ?? '';
      return createBulkExperiences(bulkCreateExperienceDto, token);
    },

    onSuccess: async (result) => {
      if (result.dryRun || result.created === 0) return;   // preview or nothing changed

      queryClient.invalidateQueries({ queryKey: [EXPERIENCES_QUERY_KEY], refetchType: 'active' });

      const paths = [...getExperienceRoutes()];
      const token = (await getToken()) ?? '';
      await triggerRevalidation(paths, token);
    },
  });
};

export const useCreateExperienceMutation = () => {
  const queryClient = useQueryClient();
  const { getToken } = useAuth();

  return useMutation<Experience, ApiError, CreateExperienceDto, { previousExperiences?: PaginatedResult<Experience> }>({
    mutationFn: async (experienceDto: CreateExperienceDto) => {
      const token = (await getToken()) ?? '';
      return createExperience(experienceDto, token);
    },

    onMutate: async (newExperienceData) => {
      await queryClient.cancelQueries({ queryKey: [EXPERIENCES_QUERY_KEY] });

      const previousExperiences = queryClient.getQueryData<PaginatedResult<Experience>>([EXPERIENCES_QUERY_KEY]);

      const defaultPagination = { totalCount: 1, totalPages: 1, currentPage: 1, currentPageSize: 1 };

      queryClient.setQueryData([EXPERIENCES_QUERY_KEY], (oldData?: PaginatedResult<Experience>) => {
        if (!oldData) {
          return {
            items:      [{ id: 'temp-id', ...newExperienceData }],
            pagination: defaultPagination,
          };
        }
        return {
          ...oldData,
          items: [{ id: 'temp-id', ...newExperienceData }, ...oldData.items],
          pagination: {
            ...oldData.pagination,
            totalCount: oldData.pagination.totalCount + 1,
          },
        };
      });

      return { previousExperiences };
    },

    onSuccess: async (createdExperience) => {
      if (!createdExperience || !createdExperience.id) return;

      queryClient.setQueryData([EXPERIENCES_QUERY_KEY], (oldData?: PaginatedResult<Experience>) => {
        if (!oldData) {
          return {
            items:      [createdExperience],
            pagination: { totalCount: 1, totalPages: 1, currentPage: 1, currentPageSize: 1 },
          };
        }
        return {
          ...oldData,
          items: oldData.items.map(experience =>
            experience.id === 'temp-id' ? createdExperience : experience
          ),
          pagination: {
            ...oldData.pagination,
            totalCount: Math.max(oldData.pagination.totalCount, oldData.items.length),
          },
        };
      });

      queryClient.setQueryData([EXPERIENCE_QUERY_KEY, createdExperience.id], createdExperience);

      const paths = [...getExperienceRoutes()];
      const token = (await getToken()) ?? '';
      await triggerRevalidation(paths, token);
    },

    onError: (_error, _newExperienceData, context) => {
      if (context?.previousExperiences) {
        queryClient.setQueryData([EXPERIENCES_QUERY_KEY], context.previousExperiences);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [EXPERIENCES_QUERY_KEY], refetchType: 'active' });
    },
  });
};

export const useActivateExperienceMutation = () => {
  const queryClient = useQueryClient();
  const { getToken } = useAuth();

  return useMutation({
    mutationFn: async (experienceId: string) => {
      const token = (await getToken()) ?? '';
      return activateExperience(experienceId, token);
    },
    onSuccess: async (_, id) => {
      queryClient.setQueryData([EXPERIENCE_QUERY_KEY, id], (oldData: Experience | undefined) => {
        if (!oldData) return;
        return { ...oldData, status: DocumentStatus.ACTIVE };
      });
      queryClient.invalidateQueries({ queryKey: [EXPERIENCES_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [EXPERIENCE_QUERY_KEY, id] });

      const paths = [...getExperienceRoutes()];
      const token = (await getToken()) ?? '';
      await triggerRevalidation(paths, token);
    },
  });
};

export const useDeactivateExperienceMutation = () => {
  const queryClient = useQueryClient();
  const { getToken } = useAuth();

  return useMutation({
    mutationFn: async (experienceId: string) => {
      const token = (await getToken()) ?? '';
      return deactivateExperience(experienceId, token);
    },
    onSuccess: async (_, id) => {
      queryClient.setQueryData([EXPERIENCE_QUERY_KEY, id], (oldData: Experience | undefined) => {
        if (!oldData) return;
        return { ...oldData, status: DocumentStatus.INACTIVE };
      });
      queryClient.invalidateQueries({ queryKey: [EXPERIENCES_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [EXPERIENCE_QUERY_KEY, id] });

      const paths = [...getExperienceRoutes()];
      const token = (await getToken()) ?? '';
      await triggerRevalidation(paths, token);
    },
  });
};

export const useDeleteExperienceMutation = () => {
  const queryClient = useQueryClient();
  const { getToken } = useAuth();

  return useMutation({
    mutationFn: async (experienceId: string) => {
      const token = (await getToken()) ?? '';
      return deleteExperience(experienceId, token);
    },
    onSuccess: async (_, id) => {
      queryClient.removeQueries({ queryKey: [EXPERIENCE_QUERY_KEY, id] });
      queryClient.setQueryData([EXPERIENCES_QUERY_KEY], (oldData: PaginatedResult<Experience> | undefined) => {
        if (!oldData) return;
        return {
          ...oldData,
          items: oldData.items.filter(experience => experience.id !== id),
        };
      });
      queryClient.invalidateQueries({ queryKey: [EXPERIENCES_QUERY_KEY] });

      const paths = [...getExperienceRoutes()];
      const token = (await getToken()) ?? '';
      await triggerRevalidation(paths, token);
    },
  });
};

export const useUpdateExperienceMutation = () => {
  const queryClient = useQueryClient();
  const { getToken } = useAuth();

  return useMutation({
    mutationFn: async (variables: { id: string; experienceDto: UpdateExperienceDto }) => {
      const token = (await getToken()) ?? '';
      return updateExperience(variables.id, variables.experienceDto, token);
    },
    onSuccess: async (updatedExperience) => {
      if (!updatedExperience || !updatedExperience.id) return;

      // Update individual experience cache
      queryClient.setQueryData([EXPERIENCE_QUERY_KEY, updatedExperience.id], updatedExperience);

      // Update experience list cache
      queryClient.setQueryData([EXPERIENCES_QUERY_KEY], (oldData?: PaginatedResult<Experience>) => {
        if (!oldData) return;

        return {
          ...oldData,
          items: oldData.items.map((experience) =>
            experience.id === updatedExperience.id ? updatedExperience : experience
          ),
        };
      });

      const paths = [...getExperienceRoutes()];
      const token = (await getToken()) ?? '';
      await triggerRevalidation(paths, token);
    },
    onSettled: (_data, _error, variables) => {
      queryClient.invalidateQueries({ queryKey: [EXPERIENCE_QUERY_KEY, variables.id] });
      queryClient.invalidateQueries({ queryKey: [EXPERIENCES_QUERY_KEY], refetchType: 'active' });
    },
  });
};
