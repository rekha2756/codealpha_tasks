require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use(
    "/api/auth",
    require("./routes/authRoutes")
);

app.use(
    "/api/posts",
    require("./routes/postRoutes")
);

app.use(
    "/api/comments",
    require("./routes/commentRoutes")
);

app.use(
    "/api/follow",
    require("./routes/followRoutes")
);

app.use(
    "/api/users",
    require("./routes/userRoutes")
);

app.use(
    "/api/likes",
    require("./routes/likeRoutes")
);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(
        `Server running on port ${PORT}`
    );
});