import { Hono } from 'hono'
import { PrismaClient } from '@prisma/client/edge'
import { withAccelerate } from '@prisma/extension-accelerate'
import { cors } from 'hono/cors'
import { v2 as cloudinary } from 'cloudinary'
import { env } from 'hono/adapter'
import { Context } from 'hono'
import "dotenv/config"
import { encodeBase64 } from 'hono/utils/encode'
import { jwt } from 'hono/jwt'
import { decode, sign, verify } from 'hono/jwt'
import { setCookie, getCookie } from 'hono/cookie'



const app = new Hono()

const prisma = new PrismaClient().$extends(withAccelerate())

interface newPost {
  title: string
  header: string
  url: string
  imgUrl: File// base64 string or remote URL

}
app.use(
  '/*',
  cors({
    origin: ['https://backend.syncmaster420l.workers.dev', 'http://localhost:5173', "https://skillradius.netlify.app"],
    allowHeaders: ['Content-Type', 'X-Custom-Header', 'Upgrade-Insecure-Requests', "Authorization"],
    allowMethods: ['POST', 'GET', 'OPTIONS'],
    exposeHeaders: ['Content-Length', 'Content-Type', 'X-Kuma-Revision'],
    maxAge: 600,
    credentials: true,
  })
)



app.get('/', (c) => {
  return c.text('Hello Hono!')
})


app.post('/addProject', async (c: Context) => {
  const body = await c.req.parseBody()

  const title = body.title as string
  const header = body.header as string
  const url = body.url as string
  const image = body.img as File

  const arrayBuffer = await image.arrayBuffer()
  const base64 = encodeBase64(arrayBuffer)

  const cloud_name = c.env.cloud_name
  const api_key = c.env.api_key
  const api_secret = c.env.CLOUDINARY_API_SECRET

  const timestamp = Math.floor(Date.now() / 1000)

  const paramsToSign = `timestamp=${timestamp}${api_secret}`
  const signatureBuffer = await crypto.subtle.digest(
    'SHA-1',
    new TextEncoder().encode(paramsToSign)
  )
  const hexSignature = [...new Uint8Array(signatureBuffer)]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')

  const formData = new FormData()
  formData.append('file', `data:${image.type};base64,${base64}`)
  formData.append('api_key', api_key)
  formData.append('timestamp', timestamp.toString())
  formData.append('signature', hexSignature)

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`, {
    method: "POST",
    body: formData,
  })

  const result = await res.json()

  if (!result.secure_url) {
    return c.json({ error: 'Upload failed', detail: result }, 500)
  }

  // ✅ Save project in database
  const createdData = await prisma.project.create({
    data: {
      title,
      header,
      url,
      imgUrl: result.secure_url, // assuming your model has `imgUrl` field
    }
  })

  return c.json({
    message: "Uploaded to Cloudinary",
    createdData,
  })
})


// app.use("/auth",async(c:Context)=>{
//   const token = await getCookie(c,"accessToken")
//   if(!token) {
//     throw new Error("access denied as no token is present!")
//   }
//   const isTokenValid = await verify(token,c.env.JWT_SECRET|| "ddafaf")
//   if(isTokenValid){
//     const decodedToken =await decode(token)

//     const decodedData = prisma.admin.findUnique(
//       {
//       where:{
//         username:decodedToken.payload.username
//       }
//     }
//   )

//     return c.json(decodedData) 
//   }

// })

app.get('/auth/getData', async (c: Context) => {
  const allData = await prisma.project.findMany()
  return c.json(allData)
})


interface auth {
  username: String,
  password: String
}
app.post("/signUp", async (c: Context) => {

  const { username, password }: { username: string, password: string } = await c.req.json()

  const queryData = await prisma.admin.create({
    data: {
      username,
      password
    }
  })

  if (Object.keys(queryData).length < 1 && !queryData.length) {
    return c.json({
      msg: "Creation failure"
    })
  }

  return c.json(
    queryData
  )
})
const secret: string = "ddafaf"

interface incomingData {
  username: String,
  password: String,
  id: String
}

// auth middleware
app.use("/admin/*", async function (c: Context, next) {

  const cookieData = await getCookie(c, "accessToken")

  if (!cookieData) {
    await next()
    // return c.json() 
  }
  else{
    
  
  const cookieIsTrue= await verify(cookieData, secret)
  if (!cookieIsTrue) {
    return c.json({
      msg: "cookie invalid!"
    })
  }
  const { header, payload } = await decode(cookieData)

  const userData = await prisma.admin.findFirst({
    where: {
      username: payload?.username
    }
  })
  if (!userData) {
    return c.json({
      msg: "some error occured as user not found!"
    })
  }
  c.set("userId", userData?.id)
  await next()
}
})


app.post("admin/login", async (c: Context) => {


  interface incomingData {
    username: String,
    password: String,
    id: String
  }
  const { username, password }: { username: string, password: string } = await c.req.json()

  if (!username && !password) {
    return c.json({
      msg: "username or password not passed for login!"
    })
  }

  const data: incomingData = await prisma.admin.findFirst({
    where: {
      username
    }
  })

  if (!data) {
    return c.json({
      msg: "user not found or invalid credentials!!"
    })

  }

  const payload = {
    username: data.username, password: data.password, id: data.id
  }

  const signedData = await sign(
    payload, secret, 'HS256'
  )
  setCookie(c, "accessToken", signedData, {
    secure: true,
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7,
    sameSite: "None"
  })


  return c.json(data)
})

app.get("/admin/checkJWT", async (c: Context) => {
  const accessToken:string = getCookie(c,"accessToken");
  if(!accessToken){
    return c.json({
      "error":"invalid access token!"
    })
  }
  const decodedToken= await decode(accessToken)

  if(!decodedToken){
    return c.json({msg:"problem occured while decoding the jwt token during login!"})

  }
    return c.json(decodedToken.payload)
  

})

export default app
