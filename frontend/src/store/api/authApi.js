import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:3000/blog",
  credentials: "include",
  prepareHeaders: (headers) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  console.log('result',result);
  if(result?.error?.status === 401){
    console.log("Access Token expired...");

    const refreshToken = localStorage.getItem("refreshToken");

    const refreshResult = await baseQuery(
      {
        url: "/user/refresh",
        method: "POST",
        body: { refreshToken },
      },
      api,
      extraOptions,
    );
    console.log('refreshResult',refreshResult);
    if (refreshResult?.data) {
      const newAccessToken = refreshResult.data.accessToken;

      localStorage.setItem("accessToken", newAccessToken);
      result = await baseQuery(args, api, extraOptions);
    } else {
      console.log("Refresh failed...");
      localStorage.clear();
      window.location.href = "/login";
    }
  }
  return result;
};

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      query: (data) => ({
        url: "/user/login",
        method: "POST",
        body: data,
      }),
    }),
    signupUser: builder.mutation({
      query: (data) => ({
        url: "/user/signup",
        method: "POST",
        body: data,
      }),
    }),
    getProfile: builder.query({
      query: () => "/user/profile", 
    }),
  }),
});
export const { useLoginUserMutation, useSignupUserMutation,useGetProfileQuery } = authApi;
