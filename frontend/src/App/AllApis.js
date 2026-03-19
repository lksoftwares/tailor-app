import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import config from "../../config";

export const AllApis = createApi({
  reducerPath: "allApi",
  baseQuery: fetchBaseQuery({
    baseUrl: config.baseUrl,
     prepareHeaders: (headers) => {
    const token = localStorage.getItem("token");

    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }

    return headers;
  },
  }),
   tagTypes: ['Customer', 'Order'],
  endpoints: (builder) => ({
    postLogin: builder.mutation({
      query: (data) => ({
        url: "/login",
        method: "POST",
        body: data
      }),
    }),
    addCustomer: builder.mutation({
      query: (data) => ({
        url: "/customer",
        method: "POST",
        body: data
      }),
      invalidatesTags: ['Customer'],
    }),
    editCustomer: builder.mutation({
      query: ({ id, data }) => ({
        url: `/customer/${id}`,
        method: "PUT",
        body: data
      }),
      invalidatesTags: ['Customer'],
    }),
    getMenuItems: builder.query({
      query: () => ({
        url: "/menus",
        method: "GET",
      }),
    }),
    getAllCustomers: builder.query({
      query: () => ({
        url: "/customers",
        method: "GET",
      }),
      providesTags: ['Customer'],
    }),
    getAllCustomersWithImages: builder.query({
      query: () => ({
        url: "/customerWithImages",
        method: "GET",
      }),
      providesTags: ['Customer'],
    }),
    getCustomerImages: builder.query({
      query: () => ({
        url: "/customerImages",
        method: "GET",
      }),
    }),
    addOrder: builder.mutation({
      query: (data) => ({
        url: "/order",
        method: "POST",
        body: data
      }),
      invalidatesTags: ['Order'],
    }),
    editOrder: builder.mutation({
      query: ({ id, data }) => ({
        url: `/order/${id}`,
        method: "PUT",
        body: data
      }),
      invalidatesTags: ['Order'],
    }),
    getAllOrders: builder.query({
      query: () => ({
        url: "/orders",
        method: "GET",
      }),
      providesTags: ['Order'],
    }),
    getAllOrdersWithImages: builder.query({
      query: () => ({
        url: "/orderWithImages",
        method: "GET",
      }),
      providesTags: ['Order'],
    }),
  }),
});

export const {
  usePostLoginMutation,
  useAddCustomerMutation,
  useGetMenuItemsQuery,
  useGetAllCustomersQuery,
  useGetAllCustomersWithImagesQuery,
  useGetCustomerImagesQuery,
  useEditCustomerMutation,
  useAddOrderMutation,
  useEditOrderMutation,
  useGetAllOrdersQuery,
  useGetAllOrdersWithImagesQuery
} = AllApis;