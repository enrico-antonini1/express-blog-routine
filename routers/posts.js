import express from "express"
import postData from "../data/postData.js"

const router = express.Router();

// INDEX
router.get("/", (req, res) => {
    // res.send("Tutti i post")
    res.json(postData)
});

// SHOW
router.get("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    // res.send("Questo è il post" + id);
    const actualPost = postData.find((p) => p-id === id)
    res.json(actualPost)
});

// STORE 
router.post("/", (req, res) => {
    res.send("Hai aggiunto nuovo post")
});

// UPDATE
router.put("/:id", (req, res) => {
    const id = req.params.id;
    res.send("Hai modificato il post" + id);
});

//MODIFY
router.patch("/:id", (req, res) => {
    const id = req.params.id;
    res.send("Hai modificato parte del post" + id);
});

//DESTROY
router.delete("/:id", (req, res) => {
    const id = req.params.id;
    res.send("Hai cancellato il post" + id);
});

export default router