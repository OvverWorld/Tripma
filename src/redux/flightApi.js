import {createApi,fetchBaseQuery} from "@reduxjs/toolkit/query/react";
export const flightApi = createApi({
    baseQuery: fetchBaseQuery({
        baseUrl: "https://tripma-832y.onrender.com"
    }),
    reducerPath:"flightApi",
    tagTypes:["flightApiHistories"],
    endpoints: (builder) => ({
        getFlights: builder.query({
            query(parasm) {
                return `/api/flights?from=${parasm.from}&to=${parasm.to}&departureDate=${parasm.departureDate}${parasm.returnDate ? `&returnDate=${parasm.returnDate}`: ""}&adultCount=${parasm.adultCount}&minorCount=${parasm.minorCount}`

            }
        }),
getPriceGrid : builder.query({
    query(parasm){
        return `/api/flights/price-grid?from=${parasm.from}&to=${parasm.to}&departureDate=${parasm.departureDate}${parasm.returnDate ? `&returnDate=${parasm.returnDate}`: ""}&adultCount=${parasm.adultCount}&minorCount=${parasm.minorCount}`
    },
    async onQueryStarted(arg,{dispatch,queryFulfilled}) {
        try{
 await queryFulfilled
            dispatch(flightApi.util.invalidateTags(["flightApiHistories"]));
        }catch(error){

        }
    }
}),
        getPriceHistory : builder.query({
providesTags : ["flightApiHistories"],
            query(){
                return '/api/flights/price-history'

            }
        })
    })


})
export const {useGetFlightsQuery,useGetPriceGridQuery,useGetPriceHistoryQuery} = flightApi
