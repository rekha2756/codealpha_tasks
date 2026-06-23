const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.use(
    "/api/auth",
    require("./routes/authRoutes")
);

app.use(
    "/api/projects",
    require("./routes/projectRoutes")
);

app.use(
    "/api/tasks",
    require("./routes/taskRoutes")
);

app.use(
    "/api/comments",
    require("./routes/commentRoutes")
);

app.listen(
    process.env.PORT,
    ()=>{
        console.log(
            `Server running on port ${process.env.PORT}`
        );
    }
);