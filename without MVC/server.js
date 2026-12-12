// // const http =require('http')
// // const url = require('url')
// // let server= http.createServer((req,res)=>{
// // console.log(req.url)

// // if (req.url == "/about") {
// //     res.end("Hi i am mubashir")
// // }else if (req.url == "/contact"){
// //     res.end("mubashir@gmail.com")
// // } else {
// //     res.end("hello from the server!");
// //   }
// // })

// // server.listen(5500,"127.0.0.1",()=>{
// //     console.log("server listening on port 5500");

// // })

// // 3rd class
import express from "express";

// const app = express();
// app.use(express.json());
// app.get("/", (req, res) => {
//   console.log(req.body);

//   res.status(200).send("hi from the server");
// });

// app.post("/signup", (req, res) => {
//   console.log(req.body);

//   res.status(200).send("user signup successfully");
// });

// app.put("/updated-user", (req, res) => {
//   console.log(req.body);

//   res.status(200).send("user updated successfully");
// });

// app.delete("/user-del", (req, res) => {
//   res.status(200).send("user deleted successfully");
// });

// app.listen(5500, () => {
//   console.log("hi janii");
// });

// 4th class
const app = express();

let port = 3000;
let cars = []

app.use(express.json());

app.use(express.static("public"))



app.post("/cars",(req, res)=>{
  console.log(req.body);
  let carsData = req.body
  if (carsData) {
    cars.push(carsData)
  }
  
  res.status(200).json({
    data : cars
  })
})

app.get("/cars", (req, res) => {
 
  res.status(200).json({
    status: false,
    message: "welcom to my showroom",
    data : cars
  });
});

// app.put("/cars",(req, res)=>{
//   console.log(req.body);
//   let carsData = req.body
//   if (carsData) {
//     cars.push(carsData)
//   }
  
//   res.status(200).json({
//      status: true,
//      message: "Car added successfully",
//     data : cars
//   })
// })

app.listen(port, () => {
  console.log(`server is listing on ${port}`);
});
