const express = require("express")
const cors = require("cors")
const fs = require("fs")
const path = require("path")

const app = express()
const PORT = 4000
const DATA_FILE = path.join(__dirname, "testimonials.json")

app.use(cors())
app.use(express.json())

// Чтение отзывов
app.get("/api/testimonials", (req, res) => {
  fs.readFile(DATA_FILE, "utf-8", (err, data) => {
    if (err) return res.status(500).json({ error: "Ошибка чтения данных" })
    res.json(JSON.parse(data || "[]"))
  })
})

// Добавление отзыва
app.post("/api/testimonials", (req, res) => {
  const newReview = req.body
  fs.readFile(DATA_FILE, "utf-8", (err, data) => {
    let testimonials = []
    if (!err && data) testimonials = JSON.parse(data)

    testimonials.push(newReview)
    fs.writeFile(DATA_FILE, JSON.stringify(testimonials, null, 2), (err) => {
      if (err) return res.status(500).json({ error: "Ошибка записи данных" })
      res.status(201).json({ message: "Отзыв сохранён" })
    })
  })
})

app.listen(PORT, () => {
  console.log(`✅ Сервер запущен: http://localhost:${PORT}`)
})
