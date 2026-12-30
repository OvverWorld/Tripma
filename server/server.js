import express from "express";
import cors from 'cors';
import dotenv from 'dotenv';
import updatePriceHistory, {getPriceHistory} from "./priceHistory.js"
dotenv.config();
   const app = express()
app.use(cors())
app.use(express.json())
app.post('/api/flights/search', (req, res) => {
    const from = req.body.from;
    const to = req.body.to;
    res.json({ from, to, });
})
app.get('/', (req, res) => {
    res.send("Tripma is running");

})
app.get("/api/flights", async (req, res) => {
    const from = req.query.from
    const to = req.query.to
    const departureDate = req.query.departureDate
    const returnDate = req.query.returnDate;
    const adultCount = Number(req.query.adultCount)
    const minorCount  = Number(req.query.minorCount)
    if(Number.isInteger(adultCount) && adultCount > 0){
         console.log("Adult count correct")
    }else{
       res.status(400).json({message:"Invalid adult count"});
        return;

    }
    if(Number.isInteger(minorCount) && minorCount >= 0){
        console.log("Minor count correct ")
    }else{
        res.status(400).json({message:"Invalid minorCount"});
        return;
    }
try{
    const duffelResult = await getDuffelOffers(from,to,departureDate,returnDate,adultCount,minorCount)
    res.json(duffelResult);

}catch(err){
        console.log(err);
        return res.status(502).json({message:"Error 502 Bad Gateway"});
}
})

const priceCache = new Map()
const inFlightRequests = new Map()

app.get("/api/flights/price-grid", async (req, res) => {
    const from = req.query.from
    const to = req.query.to
    const departureDate = req.query.departureDate
    const returnDate = req.query.returnDate;
    const adultCount = Number(req.query.adultCount)
    const minorCount = Number(req.query.minorCount)
    if(Number.isInteger(adultCount) && adultCount>0 ){
        console.log("adultCount correct")
    }else{
        res.status(400).json({message:"adultCount invalid "})
        return;
    }
    if(Number.isInteger(minorCount) && minorCount >= 0){
        console.log("Minor count correct ")
    }else{
        res.status(400).json({message:"Minor count invalid "})
        return;
    }
    const pattern = /^[A-Z]{3}$/
    const datesPattern = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/

    if(!from || !to || from === to || !pattern.test(from) || !pattern.test(to)){
 res.status(400).json({message:"status invalid"})
        return
    }
    if(!departureDate || !datesPattern.test(departureDate)){
        return res.status(400).json({message:"departureDate invalid"})
    }
    const date = new Date(departureDate)
    const isInvalid = Number.isNaN(date.getTime())
    const dateReturn = new Date(returnDate)
    const isInvalidReturn = Number.isNaN(dateReturn.getTime())
    if(isInvalid){
        return res.status(400).json({message:"invalid"})
    }
    if(departureDate !== date.toISOString().split("T")[0]){
        return res.status(400).json({message:"departureDate invalid "})
    }
    if(returnDate )  {
    if(  isInvalidReturn ||dateReturn < date ||!datesPattern.test(returnDate) || returnDate !== dateReturn.toISOString().split("T")[0] ){
return res.status(400).json({message:"returnDate invalid "})
    }
}


    const cacheKey = `${departureDate}-${returnDate}-${adultCount}-${minorCount}-${to}-${from}`
    const cached = priceCache.get(cacheKey)
    if(priceCache.has(cacheKey)){
 if(cached.status === "ready"){
    if(Date.now() < cached.expiresAt){
        res.json(cached.data)
        console.log("Cache HIT")
        return
    }else{
        priceCache.delete(cacheKey)
    }

}


    }
    try{

        if(inFlightRequests.has(cacheKey)){
            const flightRequestPromise = await inFlightRequests.get(cacheKey)
            console.log("In-flight HIT")
            return res.json(flightRequestPromise.result)

        }
        var duffelCallculatedResult =  calculatePriceGrid(from,to,departureDate,returnDate,adultCount,minorCount,cacheKey,cached,priceCache)
        console.log(duffelCallculatedResult)
        inFlightRequests.set(cacheKey,duffelCallculatedResult)
        const result = await duffelCallculatedResult

        if(result.hasErrors === false ) {
            const expiresAt = Date.now() + 300000
            priceCache.set(cacheKey, {data: result.result, expiresAt, status:"ready"})

        }
        res.json(result.result);
    }catch(err){
        console.log(err);
        return res.status(502).json({message:"Error 502 Bad Gateway"});
    }finally {
if(duffelCallculatedResult){
    inFlightRequests.delete(cacheKey)
}
    }


})
async function getDuffelOffers(from,to,departureDate,returnDate,adultCount,minorCount) {
    const passengers = Array.from(
        {length:adultCount},
        () => ({type:"adult"})
    )
    const minorsPassengers = Array.from(
        {length:minorCount},
        () => ({type:"child"})
    )
    const allPassengers = [...passengers,...minorsPassengers]
    const slices =  [
        {
            origin:from,destination:to, departure_date:departureDate
        }
    ]

    if(returnDate){
        slices.push({origin:to, destination:from,departure_date:returnDate})
    }
    try{
        const requestBody = {
            data:{slices:slices,passengers:allPassengers},
        }
        const response =  await fetch("https://api.duffel.com/air/offer_requests" ,{method:"POST", body: JSON.stringify(requestBody), headers:{"Authorization": `Bearer ${process.env.DUFFEL_API_TOKEN}`,
                "Duffel-Version":"v2",
                "Content-Type":"application/json"}});
        if(response.ok){
          const data = await response.json();

            if(!Array.isArray(data.data.offers)){
throw new Error("Invalid Duffel offers response")
            }
            return data?.data.offers
        }else{
         console.log(response.status)
            const responseTextStatus = await response.text()
            const statusError = new Error(responseTextStatus)
            statusError.status = response.status
            throw statusError
        }
    }catch (error){
        console.log(error.status)
       throw error
    }



}
 async function calculatePriceGrid (from,to,departureDate,returnDate,adultCount,minorCount){

     const offsets = [-2,-1,0,1,2]
     const offsetDates = offsets.map((offset) => {
         const date = new Date(departureDate);
         date.setUTCDate(date.getUTCDate() + offset)
         return date.toISOString().split("T", )[0]
     })
     const returnDates =  returnDate ? offsets.map((offset) => {
         const date = new Date(returnDate);
         date.setUTCDate(date.getUTCDate() + offset)
         return date.toISOString().split("T", )[0]
     }) : []
     console.log(returnDates)
     console.log(offsetDates)
     let combinations =[]
     for (let i = 0; i < offsetDates.length; i++) {
         for (let j = 0; j < returnDates.length; j++) {
             if(returnDates[j] >= offsetDates[i] ) {
                 combinations.push({departureDate: offsetDates[i], returnDate : returnDates[j]})
             }

         }
     }
     if(!returnDate){
         for (let i =0; i < offsetDates.length; i++){
             if(offsetDates[i] >= new Date().toISOString().split("T")[0]){
                 combinations.push({departureDate: offsetDates[i]})
             }
         }
     }
     const priceResults = combinations.map((item)=>{
         return ({
             ...item,
             price:null,
             currency: null
         })
     })
     const result = ({from,to,departureDate,returnDate,adultCount,minorCount,combinations,priceResults})

     console.log("Комбинации",combinations,combinations.length)
     let hasErrors = false

     for (const value of combinations) {
         try{
             if(new Date().toISOString().split("T")[0] > value.departureDate){
                 continue
             }

             const duffelResult = await getDuffelOffers(from,to,value.departureDate,value.returnDate,adultCount,minorCount)

             const price = duffelResult.map((item)=>{
                 return Number(item.total_amount)
             })
             let minPrice
             if(duffelResult.length === 0){
                 minPrice = null
             }else{
                 minPrice = Math.min(...price)
                 console.log("минимальная цена ", minPrice)
             }
             console.log(duffelResult,duffelResult.length);
             const findPrice = duffelResult?.find(item => Number(item.total_amount) === minPrice)
             const currency = findPrice?.total_currency ?? null
             const findSimiliarDates = priceResults?.find(item => item.departureDate === value.departureDate && item.returnDate === value.returnDate)
             if(findSimiliarDates){
                 findSimiliarDates.price = minPrice
                 findSimiliarDates.currency = currency
             }
             if(minPrice === null || currency === null){

             }else{
                 await updatePriceHistory({ from, to,depart: value.departureDate,arrive: value.returnDate ? value.returnDate : null, adultCount, minorCount, price:minPrice, currency})
             }
             console.log(value)
         }catch(err){
             hasErrors = true
             console.log(err);
             if(err.status === 429){
                 break
             }
         }

     }

     return {result,hasErrors}
}
app.get("/api/flights/price-history", async (req, res) => {
try{
    const priceHistory =    await getPriceHistory()
    res.json(priceHistory)
}catch (e){
    res.status(500).json({message:e.code})

}

})


app.listen(process.env.PORT || 3000, () => {
    console.log('Server started on port 3000');
})
