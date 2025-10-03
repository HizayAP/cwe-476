const express = require('express');
const app = express();
const port = 3000;

const alumnos = [
    { nombre: "Pedro", apellido: "Perez" },
    { nombre: "Rosa", apellido: "Vazquez" },
    { nombre: "Susana", apellido: "Ochoa" }
];

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.post('/alumno', (req, res) => {
    if (req.body.id) {
        // Se resta 1 porque los arreglos empiezan en 0, pero los IDs en 1.
        const alumno = alumnos[req.body.id - 1];
        res.send(`Hola ${alumno.nombre} ${alumno.apellido}`);
    } else {
        res.send('No se ha especificado el id del alumno.');
    }
});

app.listen(port, () => {
    console.log(`Aplicación de ejemplo escuchando en el puerto ${port}`);
});