const getAllmotocicletas = async (db) => {
  return await db.collection('motocicletas').find({}).toArray();
};

const createMotocicleta = async (db, data) => {
  return await db.collection('motocicletas').insertOne(data);
};

export {
  getAllmotocicletas,
  createMotocicleta
};