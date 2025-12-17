import { log } from "console";
import express from "express";
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from "url";

const __fileName = fileURLToPath(
    import.meta.url);
const __dirname = path.dirname(__fileName);

const app = express();
const planetDetails = JSON.parse(fs.readFileSync(path.join(__dirname, 'public/views/data.json')));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, 'public/views'))
app.use(express.static(path.join(__dirname, 'public')));

app.get("/", (req, res) => {
    const data = planetDetails[0];
    res.render("index", { data });
})
app.get("/venus", (req, res) => {
    const data = planetDetails[1];
    res.render("index", { data });
})
app.get("/earth", (req, res) => {
    const data = planetDetails[2];
    res.render("index", { data });
})
app.get("/mars", (req, res) => {
    const data = planetDetails[3];
    res.render("index", { data });
})
app.get("/jupiter", (req, res) => {
    const data = planetDetails[4];
    res.render("index", { data });
})
app.get("/saturn", (req, res) => {
    const data = planetDetails[5];
    res.render("index", { data });
})
app.get("/uranus", (req, res) => {
    const data = planetDetails[6];
    res.render("index", { data });
})
app.get("/neptune", (req, res) => {
    const data = planetDetails[7];
    res.render("index", { data });
})

const port = 3002;
app.listen(port, () => {
    console.log(port);
})