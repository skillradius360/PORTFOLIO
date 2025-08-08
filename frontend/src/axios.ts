import axios from "axios"

const instance = axios.create ( {
    baseURL: "https://backend.syncmaster420l.workers.dev",
   headers:{
    "Content-Type":"application-json"
   }
 })


 export default instance 