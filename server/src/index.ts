import { initServer } from "./apps";
async function main() {
    const app = await initServer();
    app.listen(8000, () => {
        console.log("Server started on http://localhost:8000");
    })
}

main();