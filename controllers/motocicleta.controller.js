import Joi from "joi";
import { createMotocicleta, getAllmotocicletas } from '../services/motocicletas.service.js';
import { getDb } from '../configs/mongodb.config.js';
import { responseSuccess, responseError } from '../helpers/response.helpers.js';

const motocicletaSchema = Joi.object({
  id: Joi.number().required(),
  nombreAlumno: Joi.string().required(),
  motorcc: Joi.number().min(50).max(500).required(),
  modelo: Joi.number().integer().min(1000).max(9999).required(),
  marca: Joi.string().min(10).required()
});

const createMotocicletaHandler = async (req, res) => {
  try {
    const { error, value } = motocicletaSchema.validate(req.body);
    if (error) return responseError(res, error.details[0].message, 400);

    const db = getDb();
    const existe = await db.collection('motocicletas').findOne({ id: value.id });
    if (existe) return responseError(res, "Ya existe una motocicleta con ese id", 409);

    const result = await createMotocicleta(db, value);
    if (result.insertedId) {
      return responseSuccess(res, { insertedId: result.insertedId }, 201);
    } else {
      return responseError(res, "No se pudo guardar la motocicleta", 500);
    }
  } catch (err) {
    console.error(err);
    return responseError(res, "Error interno del servidor", 500);
  }
};

const getmotocicletasHandler = async (req, res) => {
  try {
    const db = getDb();
    const motos = await getAllmotocicletas(db);
    return responseSuccess(res, motos, 200);
  } catch (error) {
    console.error(error);
    return responseError(res, "Error interno del servidor", 500);
  }
};

export {
  getmotocicletasHandler,
  createMotocicletaHandler
};