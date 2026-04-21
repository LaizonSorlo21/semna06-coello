import Producto from "../models/Producto.js";


// CREAR

export const crearProducto=async(req,res)=>{

try{

const producto=await Producto.create(req.body);

res.status(201).json(producto);

}catch(error){

res.status(400).json({
error:error.message
});

}

};




// LISTAR

export const obtenerProductos=async(req,res)=>{

try{

const {
page=1,
limit=5,
categoria,
nombre,
orden

}=req.query;

let filtro={};

if(categoria){

filtro.categoria=categoria;

}

if(nombre){

filtro.nombre={
$regex:nombre,
$options:"i"
};

}

let consulta=Producto.find(filtro);


if(orden==="asc"){

consulta=consulta.sort({precio:1});

}

if(orden==="desc"){

consulta=consulta.sort({precio:-1});

}


consulta=consulta
.skip((page-1)*limit)
.limit(Number(limit));


const productos=await consulta;

res.json(productos);

}catch(error){

res.status(500).json({
error:"Error servidor"
});

}

};




// OBTENER ID

export const obtenerProducto=async(req,res)=>{

try{

const producto=await Producto.findById(req.params.id);

if(!producto){

return res.status(404).json({
error:"No encontrado"
});

}

res.json(producto);

}catch(error){

res.status(400).json({
error:"ID inválido"
});

}

};




// UPDATE

export const actualizarProducto=async(req,res)=>{

try{

const producto=await Producto.findByIdAndUpdate(
req.params.id,
req.body,
{
new:true,
runValidators:true
}
);

if(!producto){

return res.status(404).json({
error:"No encontrado"
});

}

res.json(producto);

}catch(error){

res.status(400).json({
error:error.message
});

}

};




// DELETE

export const eliminarProducto=async(req,res)=>{

try{

const producto=await Producto.findByIdAndDelete(req.params.id);

if(!producto){

return res.status(404).json({
error:"No encontrado"
});

}

res.json({
mensaje:"Eliminado"
});

}catch(error){

res.status(400).json({
error:"ID inválido"
});

}

};
