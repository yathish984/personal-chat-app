const mongoose = require("mongoose");

mongoose.connect(process.env.mongodb_uri || "mongodb+srv://yathish984:<db_password>@cluster0.me0ftjx.mongodb.net/?appName=Cluster0")
        .then(() => console.log("MongoDB connected"))
        .catch(err => console.log(err));

        const Chat = require("./ChatSchema");

        io.on("connection", (socket) => {
            socket.on("message", async(msg) => {
                await Chat.create({ message: msg });
                io.emit("message", msg);
            });
        });
        const bcrypt = require("bcryptjs");
        const jwt = require("jsonwebtoken");
        const User = require("./UserSchema");

        app.post("/register", async(req, res) => {
            const hash = await bcrypt.hash(req.body.password, 10);
            await User.create({ username: req.body.username, password: hash });
            res.send("User registered");
        });


        const express = require("express");
        const http = require("http");
        const multer = require("multer");
        const { Server } = require("socket.io");

        const app = express();
        const server = http.createServer(app);
        const io = new Server(server);

        app.use(express.static("public")); app.use("/uploads", express.static("uploads"));

        const storage = multer.diskStorage({
            destination: "uploads/",
            filename: (req, file, cb) => {
                cb(null, Date.now() + "-" + file.originalname);
            }
        });
        const upload = multer({ storage });

        app.post("/upload", upload.single("file"), (req, res) => {
            res.send("File uploaded successfully");
        });

        io.on("connection", (socket) => {
            socket.on("message", (msg) => {
                io.emit("message", msg);
            });
        });
        const PORT = process.env.PORT || 3000; server.listen(PORT, () => {
            console.log("Server running");
        });

        server.listen(3000, () => {
            console.log("Server running at http://localhost:3000");
        }); app.post("/login", async(req, res) => {
            const user = await User.findOne({ username: req.body.username });
            if (!user) return res.status(401).send("User not found");

            const valid = await bcrypt.compare(req.body.password, user.password);
            if (!valid) return res.status(401).send("Wrong password");

            const token = jwt.sign({ id: user._id }, "SECRET123");
            res.json({ token });
        });

        function auth(req, res, next) {
            const token = req.headers.authorization;
            if (!token) return res.status(403).send("Access denied");

            jwt.verify(token, "SECRET123", () => next());
        }