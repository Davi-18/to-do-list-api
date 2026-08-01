import { app } from "./config/expressConfig";
const port = 3333;

app.listen(port, () => {
    console.log(`servidor: https://localhost:${port}`);
});
