// Need to use the React-specific entry point to import createApi
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./axiosBaseQuery";

const tagTypes: string[] = ["USER", "CATEGORY"];

// Define a service using a base URL and expected endpoints
export const baseApi = createApi({
  reducerPath: "baseApi",
  // baseQuery: fetchBaseQuery({
  //   baseUrl: 'http://localhost:4000/api/v1'
  //  }),
  baseQuery: axiosBaseQuery({
    baseUrl: "http://localhost:4000/api/v1",
  }),
  endpoints: () => ({}),
  tagTypes: tagTypes,
});
