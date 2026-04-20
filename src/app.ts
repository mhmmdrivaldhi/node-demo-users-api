import express from "express";
import { userRouter } from "./routes/user.routes";
import { config } from "./config/config";

const app = express();

app.use(express.json());
app.use('/api', userRouter);

app.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
});

export default app;