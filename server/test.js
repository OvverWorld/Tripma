import priceHistory from "./priceHistory.js";
import fs from 'node:fs/promises';
 const awaitPriceHistory = await priceHistory({ from:"TLL", to:"CDG", depart:"2027-01-10", arrive:"2027-01-15", adultCount:1, minorCount:0, price:130, currency:"EUR"})
console.log(awaitPriceHistory);