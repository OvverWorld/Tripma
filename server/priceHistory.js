    import fs from 'node:fs/promises';
     async function updatePriceHistory({ from, to, depart, arrive, adultCount, minorCount, price, currency}){
        let data = []
    let findHistory
         let priceChange = null
         let difference = null
        try{
          const readPriceHistory =  await fs.readFile("data.json", 'utf8')
    data =  JSON.parse(readPriceHistory);
           findHistory =  data.find(item =>  item.from === from && item.to === to && item.depart === depart && item.arrive === arrive && item.adultCount === adultCount && item.minorCount === minorCount);

           if(findHistory){
               const lastObservation = findHistory.observation.at(-1)
               findHistory.observation.push({price:price,currency:currency, observedAt: Date.now()})
               if(lastObservation){
                    difference =  price - lastObservation.price
    if( lastObservation.price < price ){
        priceChange = "increased"

    }else if(lastObservation.price === price ){
    priceChange = "unchanged"

    }else{
    priceChange = "decreased"

    }
               }
           }else if (findHistory === undefined){
               copyFunction({ from, to, depart, arrive, adultCount, minorCount, price, currency,data})
           }
        }catch(e){
            console.log("error: "+e.message);
            console.log(e.code)
            if(e.code === "ENOENT"){
                copyFunction({ from, to, depart, arrive, adultCount, minorCount, price, currency,data})
            }else{
                throw e

            }
        }
        await fs.writeFile("data.json", JSON.stringify(data), 'utf8')
         return{difference,priceChange}
    }

    function copyFunction ({ from, to, depart, arrive, adultCount, minorCount, price, currency,data}){
        const copy  = {from:from,to:to,depart:depart,arrive:arrive,adultCount:adultCount,minorCount:minorCount,observation: [{price:price,currency:currency, observedAt:Date.now()}]};
        data.push(copy)

    }
     export  async function getPriceHistory (){
         let data
         try {
             const readPriceHistory = await fs.readFile("data.json", 'utf8')
             data = JSON.parse(readPriceHistory);
         }catch(e){
             if(e.code === "ENOENT"){
                 data = []
             }else{
                 throw e

             }
         }
         return data



    }

    export default updatePriceHistory