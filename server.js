const express = require('express');
require('dotenv').config();

const app= express();
const PORT =process.env || 3000;
const APP_NAME= process.env.APP_ENV || 'API Web';
const APP_ENV=process.env.NODE_ENV || 'desarrollo';

//RUTA PRINCIAPAL ================================
app.get('/',(req,res)=>{
    res.status(200).json({
        mensaje:'Api funcionando',
        aplicacion: APP_NAME,
        entorno: APP_ENV
    });
});
//verificar entorno
app.get('/api/entorno', (req, res)=>{
    res.status(200).json({
        aplicacion: APP_NAME,
        entorno: APP_ENV,
        puerto: PORT,
        descripcion: 'ruta para verificar el entorno',
    });
});

//simular proyecto
app.get('/api/entorno', (req, res)=>{
    res.status(200).json({
        aplicacion: APP_NAME,
        modulo: 'Arquitectura web',
        tema:'Control de versiones y entornos' ,
        tecnologias: ['Node.js', 'Express', 'Dotenv','Git', 'GitHub'],
    });
});
app.use((req, res)=>{
    res.status(404).json({
        mensaje:'Ruta no encontrada',
        ruta: req.originalUrl
    });
});
app.listen(PORT,()=>{
    console.log(`${APP_NAME} ejecutandose en http://localhots:${PORT}`);
        console.log(`Entorno actual: ${APP_ENV}`)
});