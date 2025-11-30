import mongoose from "mongoose";

const reglaSchema = mongoose.Schema({
  sintomas: [{ type: String, required: true }],
  diagnostico: { type: String, required: true }
});

export default mongoose.model("Regla", reglaSchema);
