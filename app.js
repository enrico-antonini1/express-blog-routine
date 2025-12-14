import express from "express"
import postRouter from "./routers/posts.js"

app.use("/posts", postRouter)

const app = express();
const port = 3000;

// rotta di prova
app.get("/", (req, res) => {
    res.send("Prova")
});

app.listen(port, () => {
    console.log("il server ascolta alla porta: " + port)
});

