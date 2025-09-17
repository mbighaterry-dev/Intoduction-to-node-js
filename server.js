import http from 'node:http'
import { getDataFromDB } from './database/db.js'
import { sendJsonResponse } from './utility/sendJsonResponse.js'
import { getDataByPathParams } from './utility/getDataByPathParams.js'


const PORT = 8000

const server = http.createServer(async(req, res) => {
    const destinations = await getDataFromDB()
    if(req.url === '/api' && req.method=== "GET") {
        sendJsonResponse(res, 200, destinations)
        // res.setHeader('Content-Type', 'application/json')
        // res.statusCode = 200
        // res.end(JSON.stringify(destinations))

    } else if(req.url.startsWith('/api/continent') && req.method==="GET") {

        const continent = req.url.split('/').pop()
        const filteredData = getDataByPathParams(destinations, 'continent', continent)

        // destinations.filter((destination) => {
        //     return destination.continent.toLowerCase() === continent.toLowerCase()
        // })
        sendJsonResponse(res, 200, filteredData)
        // res.setHeader('Content-Type', 'application/json')
        // res.statusCode = 200
        // res.end(JSON.stringify(filteredData))

    } else if(req.url.startsWith('/api/country') && req.method==="GET") {

        const country = req.url.split('/').pop()
        const filteredData = getDataByPathParams(destinations, 'country', country)
        
        // destinations.filter((destination) => {
        //     return destination.country.toLowerCase() === country.toLowerCase()
        // })
        sendJsonResponse(res, 200, filteredData)
        // res.setHeader('Content-Type', 'application/json')
        // res.statusCode = 200
        // res.end(JSON.stringify(filteredData))

    } 
    
    else{
        sendJsonResponse(res, 404, ({error: "Not found", message: "The requested routes does not exist"}))
        // res.setHeader('Content-Type', 'application/json')
        // res.statusCode=404
        // res.end(JSON.stringify({error: "Not found", message: "The requested routes does not exist"}))
    }
})
server.listen(PORT, () => console.log(`Server is running on port: ${PORT}`))
