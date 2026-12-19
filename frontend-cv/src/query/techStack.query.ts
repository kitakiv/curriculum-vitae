
import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { TechStackPaginationResponse } from "@/gql/graphql";
import { TECHSTACK_GET_PAGINATED_QUERY } from "@/graphql/techStack.graphql";
import { TechstackPaginationQuery, TechstackPaginationQueryVariables } from "@/gql/graphql";
import { fetchGraphQL } from "./graphql";
import { GetTechStacksQuery, GetProjectsByTechStackQuery } from "@/gql/graphql";
import { apiClient } from "@/lib/api";
import { cache } from "react";
import { TECHSTACKS_GET_QUERY } from "@/graphql/techStack.graphql";


async function getTechStacks() {
  try {
    const res = await apiClient.fetchGraphQL<{data: GetTechStacksQuery}>(TECHSTACKS_GET_QUERY);
    return res.data.data.techstacks || [];
  } catch (error) {
    console.error("Error fetching tech stacks:", error);
    throw error;
  }
}

async function getTechStackPagination({ limit, page, categoryId }: { limit: number, page: number, categoryId: string | null }): Promise<TechStackPaginationResponse> {
  try {
    const res = await apiClient.fetchGraphQL<{data: TechstackPaginationQuery}>(TECHSTACK_GET_PAGINATED_QUERY, { variables: { limit, page, categoryId } });
    return res.data.data.techstackPagination;
  } catch (error) {
    console.error("Failed to fetch tech stacks:", error);
    throw error;
  }
}

const getTechStacksPaginationCached = cache(getTechStackPagination);



const getTechStacksCached = cache(getTechStacks);

export {getTechStacksPaginationCached, getTechStacksCached, getTechStacks, getTechStackPagination };
