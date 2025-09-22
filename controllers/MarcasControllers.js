// controllers/MarcasControllers.js
import { conectar } from "../models/conexion.js";

const crud_marca = {};

// Listar
crud_marca.listar = (req, res) => {
  const sql = "SELECT idMarca, marca FROM marcas ORDER BY idMarca DESC";
  conectar.query(sql, (error, rows) => {
    if (error) return res.status(500).send(error.message);
    res.render("marcas", { resultado: rows });
  });
};

// Crear
crud_marca.crear = (req, res) => {
  const { marca } = req.body;
  if (!marca || !marca.trim()) return res.redirect("/marcas");
  const sql = "INSERT INTO marcas (marca) VALUES (?)";
  conectar.query(sql, [marca.trim()], (error) => {
    if (error) return res.status(500).send(error.message);
    res.redirect("/marcas");
  });
};

// Editar
crud_marca.editar = (req, res) => {
  const { id } = req.params;
  const { marca } = req.body;
  const sql = "UPDATE marcas SET marca=? WHERE idMarca=?";
  conectar.query(sql, [marca, id], (error) => {
    if (error) return res.status(500).send(error.message);
    res.redirect("/marcas");
  });
};

// Eliminar
crud_marca.eliminar = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM marcas WHERE idMarca=?";
  conectar.query(sql, [id], (error) => {
    if (error) return res.status(500).send(error.message);
    res.redirect("/marcas");
  });
};

export { crud_marca };
