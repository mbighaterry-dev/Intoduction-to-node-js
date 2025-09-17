import http from 'node:http'
import { getDataFromDB } from './database/db.js'
import { sendJsonResponse } from './utility/sendJsonResponse.js'
import { getDataByPathParams } from './utility/getDataByPathParams.js'
import { getDataByQueryParams } from './utility/getDataByQueryParams.js'
// import { getDataByQueryParams } from './utility/getDataByQueryParams.js'


const PORT = 8000

const server = http.createServer(async(req, res) => {

    const urlObj = new URL(req.url, `http://${req.headers.host}`)
    const queryObj = Object.fromEntries(urlObj.searchParams)
    const destinations = await getDataFromDB()
    if(urlObj.pathname && req.method=== "GET") {
        let filteredData = getDataByQueryParams(destinations, queryObj)

        sendJsonResponse(res, 200, filteredData)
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


// import http from 'node:http'
// import { queryObjects } from 'node:v8'

// const PORT = 8000
// const server = http.createServer((req, res) => {
//     const urlObj = new URL(req.url, `http://${req.headers.host}`)
//     const queryObj = Object.fromEntries(urlObj.searchParams)
//     console.log(queryObj)
// })
// server.listen(PORT, () => console.log(`Server running on port: ${PORT} `))


