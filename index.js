// index.js
import express from 'express'
import { crud_marca } from './controllers/MarcasControllers.js'
import { crud_producto } from './controllers/ProductosControllers.js'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const PORT = 3000
const app = express()

app.use(express.urlencoded({ extended: false }))
app.use(express.static('public'))
app.set('view engine', 'ejs')

// Home
app.get('/', (req, res) => res.render('index'))

/* -------- MARCAS -------- */
app.get('/marcas', crud_marca.listar)                 // Listado
app.post('/marcas/crear', crud_marca.crear)           // Crear
app.post('/marcas/editar/:id', crud_marca.editar)     // Editar
app.post('/marcas/eliminar/:id', crud_marca.eliminar) // Eliminar

/* ------- PRODUCTOS ------ */
app.get('/productos', crud_producto.listar)
app.post('/productos/crear', crud_producto.crear)
app.post('/productos/editar/:id', crud_producto.editar)
app.post('/productos/eliminar/:id', crud_producto.eliminar)

app.listen(PORT, () =>
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`)
)

app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap/dist')))
app.use('/icons', express.static(path.join(__dirname, 'node_modules/bootstrap-icons/font')))
app.use(express.static(path.join(__dirname, 'public'))) // favicon y css propios
