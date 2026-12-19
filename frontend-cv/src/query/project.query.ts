
import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { PROJECTS_GET_PAGINATED_QUERY } from "@/graphql/project.graphql";
import {
  GetProjectsPaginationQuery,
  GetProjectsPaginationQueryVariables,
  ProjectPaginationResponse
} from "@/gql/graphql";

import { apiClient } from "@/lib/api";
import { cache } from "react";



async function getProjects({ limit, page, techId }: { limit: number, page: number, techId: string | null }): Promise<ProjectPaginationResponse> {
  try {
    const res = await apiClient.fetchGraphQL<{data: ProjectPaginationResponse}>(PROJECTS_GET_PAGINATED_QUERY, { variables: { limit, page, techId } });
    return res.data.data.projectsPagination;
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    throw error;
  }
}

const getProjectsCached = cache(getProjects);

export { getProjects, getProjectsCached };