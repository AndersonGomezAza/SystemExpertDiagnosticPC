import mongoose from "mongoose";

const diagnosticoSchema = mongoose.Schema({
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario" },
  sintomas: [{ type: String }],
  resultado: { type: String },
  fecha: { type: Date, default: Date.now }
});

export default mongoose.model("Diagnostico", diagnosticoSchema);
