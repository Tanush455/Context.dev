import { app } from "./index.js";
import { createServer } from "http";

const PORT = process.env.PORT || 3005;

const server = createServer(app);

server.listen(PORT, () => {
    console.log(`Listening to port ${PORT}`);
});

// --- ERROR HANDLING & SAFETY NETS ---

process.on("unhandledRejection", (err: Error) => {
    console.error("UNHANDLED REJECTION! 💥 Shutting down...");
    console.error(err.name, err.message);

    server.close(() => {
        process.exit(1);
    });
});

process.on("uncaughtException", (err: Error) => {
    console.error("UNCAUGHT EXCEPTION! 💥 Shutting down...");
    console.error(err.name, err.message);
    process.exit(1);
});


// SIGTERM (Received when killed by a process manager like Kubernetes, Docker, or AWS)
process.on("SIGTERM", () => {
    console.log("👋 SIGTERM RECEIVED. Shutting down gracefully");
    server.close(() => {
        console.log("💥 Process terminated!");
    });
});

// SIGINT (Received when you press Ctrl + C in the terminal)
process.on("SIGINT", () => {
    console.log("👋 SIGINT RECEIVED. Shutting down gracefully");
    server.close(() => {
        console.log("💥 Process terminated!");
    });
});