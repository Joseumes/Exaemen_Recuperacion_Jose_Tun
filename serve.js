import dotenv from 'dotenv';
import { connectToMongo } from './configs/mongodb.config.js';
import express from 'express';
import motocicletasRoutes from './routes/motocicletas.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use('/api/motocicletas', motocicletasRoutes);

const startServer = async () => {
    try {
        await connectToMongo();
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en el puerto ${PORT}`);
        });
    } catch (error) {
        console.error("Error al iniciar el servidor:", error);
    }
};

startServer();