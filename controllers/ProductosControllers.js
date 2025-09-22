// controllers/ProductosControllers.js
import { conectar } from "../models/conexion.js";

const crud_producto = {};

// Listar
crud_producto.listar = (req, res) => {
  const sql = `
    SELECT p.idProducto, p.producto, p.idMarca, m.marca,
           p.Descripcion, p.precio_costo, p.precio_venta, p.existencia
    FROM productos p
    LEFT JOIN marcas m ON p.idMarca = m.idMarca
    ORDER BY p.idProducto DESC
  `;
  conectar.query(sql, (error, rows) => {
    if (error) return res.status(500).send(error.message);
    // además necesito las marcas para el <select>
    conectar.query("SELECT idMarca, marca FROM marcas ORDER BY marca ASC", (e2, marcas) => {
      if (e2) return res.status(500).send(e2.message);
      res.render("productos", { resultado: rows, marcas });
    });
  });
};

// Crear
crud_producto.crear = (req, res) => {
  const { producto, idMarca, Descripcion, precio_costo, precio_venta, existencia } = req.body;
  const sql = `
    INSERT INTO productos (producto, idMarca, Descripcion, precio_costo, precio_venta, existencia)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  conectar.query(sql, [producto, idMarca, Descripcion, precio_costo, precio_venta, existencia], (error) => {
    if (error) return res.status(500).send(error.message);
    res.redirect("/productos");
  });
};

// Editar
crud_producto.editar = (req, res) => {
  const { id } = req.params;
  const { producto, idMarca, Descripcion, precio_costo, precio_venta, existencia } = req.body;
  const sql = `
    UPDATE productos
      SET producto=?, idMarca=?, Descripcion=?, precio_costo=?, precio_venta=?, existencia=?
    WHERE idProducto=?
  `;
  conectar.query(sql, [producto, idMarca, Descripcion, precio_costo, precio_venta, existencia, id], (error) => {
    if (error) return res.status(500).send(error.message);
    res.redirect("/productos");
  });
};

// Eliminar
crud_producto.eliminar = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM productos WHERE idProducto=?";
  conectar.query(sql, [id], (error) => {
    if (error) return res.status(500).send(error.message);
    res.redirect("/productos");
  });
};

export { crud_producto };
