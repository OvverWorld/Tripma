import "../../../styles/PriceInsights.scss"
import "../../../styles/PriceHistory.scss"
import "../../../styles/PriceRating.scss"
import {useGetPriceGridQuery,useGetPriceHistoryQuery} from "../../../redux/flightApi.js";
function PriceInsights({departureDate,returnDate,from,to,adultCount,minorCount,offers}) {
    console.log("PRICE INSIGHTS RENDERED");
    console.log( "Дата вылета",departureDate , "Дата возвращения", returnDate )
    const departureDateForApi = departureDate ? `${departureDate.getFullYear()}-${(departureDate.getMonth()+1).toString().padStart(2,"0")}-${departureDate.getDate().toString().padStart(2,"0")}` : ""
    const returnDateForApi = returnDate ? `${returnDate.getFullYear()}-${(returnDate.getMonth()+1).toString().padStart(2,"0")}-${(returnDate.getDate().toString().padStart(2,"0"))}`: ""
    const priceGirdResult = useGetPriceGridQuery (
        {
            departureDate:departureDateForApi,
            returnDate:returnDateForApi,
            from:from,
            to:to,
            adultCount:adultCount,
            minorCount:minorCount,
        },
        {
            skip: !from || !to|| !departureDate
        }
        )
    console.log(from,to,departureDateForApi,returnDateForApi)
    console.log(priceGirdResult)
    const priceHistory  = useGetPriceHistoryQuery ()
    const saveHistory = priceHistory.data ?? []
    const arriveHistory = returnDateForApi || null
    const findPriceHistory = saveHistory.find(item => item.from === from && item.to === to && item.depart === departureDateForApi && item.arrive === arriveHistory && item.adultCount === adultCount && item.minorCount === minorCount)
    console.log(findPriceHistory?.observation)
    console.log("FULL PRICE HISTORY RESULT:", priceHistory);

    console.log("PRICE HISTORY STATE:", {
        data: priceHistory.data,
        isLoading: priceHistory.isLoading,
        isSuccess: priceHistory.isSuccess,
        isError: priceHistory.isError,
        error: priceHistory.error
    });
    console.log(saveHistory.length);

const offsets = [-2,-1,0,1,2]
 const dates = offsets.map((item)=>{
     const date = new Date(departureDate)
     date.setDate(date.getDate() + item)
     return date

 })
    const priceResult = priceGirdResult?.data?.priceResults ?? []
    console.log(priceResult)
    const returnDates =  returnDate ? offsets.map((item)=>{
        const date = new Date(returnDate)
        date.setDate(date.getDate() + item)
        return date
    }) : []
const safeOffers = offers ?? []
 const prices =  safeOffers.map((offer)=>{
return Number(offer.total_amount)
    })
    const minPrice = prices.length > 0 ? Math.min(...prices) : null
const cheapestOffer =  safeOffers.find((offer)=>{
    return Number(offer.total_amount) === minPrice
})

    console.log(safeOffers.length,minPrice,cheapestOffer)

    const datesDeparture =  priceResult.map((item)=>{
        return item.departureDate
    })
    const observations = findPriceHistory?.observation ?? []
    const copyObservations = [...observations]
    const sortedObservations  = copyObservations.sort((a,b)=>{
return a.observedAt - b.observedAt
    })
    const width = 397
    const height = 192
    const padding = 20
    const jobWidth = width - padding * 2
    const jobHeight = height - padding * 2
    const firstStep = padding

    let step
    if(sortedObservations.length > 1){
        step = jobWidth / (sortedObservations.length - 1)
    }
const pricesObserv = sortedObservations.map((item)=>{
    return item.price
})
    let minObserv
    let maxObserv
    if(pricesObserv.length > 0){
         minObserv = Math.min(...pricesObserv)
         maxObserv  = Math.max(...pricesObserv)
    }else{
        minObserv = null
        maxObserv = null
    }
    console.log(minObserv,maxObserv)
    const chartPoints = sortedObservations.map((observation, index)=>{
        let x
        let y
if(sortedObservations.length === 1 ){
x = width / 2
    y = height / 2
}else if(sortedObservations.length > 1){
   x = (firstStep) +index * step

}
if(maxObserv === minObserv){
    y = height / 2
}else {
    const  ratio = ( observation.price - minObserv) / (maxObserv - minObserv)
    y = (height - padding) - (ratio * jobHeight)
}


        return {observation,x,y}
})
    const chartPointCoordinates  = chartPoints.map((item)=>{
        return `${item.x},${item.y}`
    })
    const points = chartPointCoordinates.join(" ")
    console.log(findPriceHistory,observations,sortedObservations,chartPoints)

const historyCurrency = observations[0]?.currency
    let formateCurrency
 if(historyCurrency){
  formateCurrency = new Intl.NumberFormat("en-US", {
         style: "currency",
         currency: historyCurrency,

     }).formatToParts(1500,1000,750,500,250).find((item => item.type === "currency"))
 }
    const areaPoints = [
        ...chartPointCoordinates,
        `${width - padding},${height - padding}`,
        `${padding},${height - padding}`
    ].join(" ")
    return (
        <aside className="price-insights">
            <h2>Price grid <span>(flexible dates)</span></h2>
            <div className={"price-insights__table-wrapper"}>
            <table>
                <thead>
                <tr>
                    <th></th>
                {dates.map((item, index) => (
                        <th key={index}>{item.toLocaleDateString("en-US", {
                            month:"numeric",
                            day:"numeric",
                        })}</th>
                ))}
                </tr>
                </thead>
                <tbody>

                {returnDates.map((row) => (
                    <tr key={row.getTime()}>
                        <th>{row.toLocaleDateString("en-US", {
                            month:"numeric",
                            day:"numeric",
                        })}

                        </th>
                        {dates.map((departure) => {
                    const depart = departure? `${departure.getFullYear()}-${(departure.getMonth()+1).toString().padStart(2,"0")}-${departure.getDate().toString().padStart(2,"0")}` : ""
                            const returnForApi = row ? `${row.getFullYear()}-${(row.getMonth() + 1).toString().padStart(2,"0")}-${row.getDate().toString().padStart(2,"0")}` : ""
                            const findPrice = priceResult.find(item => item.departureDate === depart && item.returnDate === returnForApi)
                            const formatedFindPrice = findPrice && findPrice.price !== null &&findPrice.price !== undefined && findPrice.currency ? new Intl.NumberFormat("en-US", {
                                style: "currency",
                                currency: findPrice.currency,
                            }).format(findPrice.price) : "-"
                            return (
                                <td key={departure.getTime()}>{formatedFindPrice ?? "-"}</td>
                            )
                        })}

                    </tr>


                ))}

                </tbody>
            </table>
            </div>
            <section>
                <h2>Price history</h2>
                <div className={"price-history"}>
                    {findPriceHistory ? <div className={"price-history__scale-value"} >
                        <p>{formateCurrency.value}1500</p>
                        <p>{formateCurrency.value}1000</p>
                        <p>{formateCurrency.value}750</p>
                        <p>{formateCurrency.value}500</p>
                        <p>{formateCurrency.value}250</p>


                    </div> : ""}
                    <div className={"price-history__scale"}>
                        { priceHistory.isLoading ? (<p>Ожидание ответа</p>) : priceHistory.isError ? (<p>Ошибка:(</p>)  :findPriceHistory ?<svg  width= "354" height= "192" >
 <polygon points={areaPoints} fill="#605DEC" fillOpacity={0.15} stroke="none"></polygon>
                            <polyline  points={points} fill="none" stroke="#605DEC" strokeWidth="2" >





                            </polyline>
 </svg> : (<p>История не найдена</p>) }
                    </div>
                </div>
            </section>
            <section>
                <div className="price-rating">
                    <div className="price-rating__header">
                <h2>Price rating</h2>  <span>Buy soon</span>
                    </div>
                <div className="price-rating__subtittle">
                 <p>We recommend booking soon. The average cost of this <br/> flight is $750, but could rise 18% to $885 in two <br/> weeks.</p>
                    <span>  <p>Tripma analyzes thousands of flights, prices, and trends to ensure you get the best deal.</p></span>
                </div>
                </div>
            </section>
        </aside>
    )
}
export default PriceInsights