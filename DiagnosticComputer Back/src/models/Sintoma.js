import mongoose from "mongoose";

const sintomaSchema = mongoose.Schema({
  nombre: { type: String, required: true },
  descripcion: { type: String }
});

export default mongoose.model("Sintoma", sintomaSchema);
