
import {createServer} from "http"
import fs from 'fs'
const server=createServer((req,res)=>{

    if(req.url!=="/")
       res.end("<h1>Hello User!! welcome to new block</h1>")

    // to read the file in good way 
    // const  file=fs.readFileSync('text.txt')
    // res.end(file)

    // to read the file 

    // const readableStream=fs.createReadStream('text.txt')
    // readableStream.pipe(res)


    //here we have  download the file and and we have to uplaad the file we can do this by two way 1 is bad way and second is  good way

    //first way
    //   const readfile=fs.readFileSync('text.txt')
    //   fs.writeFileSync('uploadFile.txt',readfile)
    //   res.end()

    // good way to copy the data from one file to another file

    const readableStream=fs.createReadStream("text.txt")
    const writeableStream=fs.createWriteStream("uploadFile.txt")

    // readableStream.on('data',(chunk)=>{
           
    //        console.log("chunk:",chunk)
    //        writeableStream.write(chunk)
    // })

    readableStream.pipe(writeableStream)
    res.end()

})  

server.listen(3000,()=>{
       console.log(`sever started at port 3000`)
})


