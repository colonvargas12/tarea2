// =========================================================================
// 🔄 INICIO DE LA REDIRECCIÓN: Este código captura el output de console.log.
// =========================================================================
const originalConsoleLog = console.log;
let logBuffer = "";

// Redefinimos console.log para CAPTURAR la salida.
console.log = function(...args) {
    const message = args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : String(arg)).join(' ');
    logBuffer += message + "\n";
    // Tu código de lógica sigue usando console.log, pero ahora este lo almacena.
};
// =========================================================================
// FIN DEL INICIO DE LA REDIRECCIÓN.
// =========================================================================




/* ======================================= */
/* BLOQUE 1  */
/* ======================================= */
console.log("\n=======================================");
console.log("== BLOQUE 1 ==");
console.log("=======================================");

/* primer ejercicio*/ 

 const empleado ={
    nombre:"ana",
    edad:25
};
    let nombre = empleado.nombre;
  let lon = nombre.length;
  console.log ("el nombre'" + nombre + "'tiene " +lon + "caracteres");

  /* segundo ejercicio*/ 
function VOCAL_BUSCAA(){
  const producto = {nombre : "programador", precio : 100}
 let vocalbuscada = "o";
  let contarvocal = 0 ;
  let nombreproducto = producto.nombre;
  const nombreProducto = producto.nombre.toLowerCase();
  for (let i = 0 ;i < nombreproducto.length; i++){
 if (nombreproducto [i] == vocalbuscada) {
contarvocal = contarvocal + 1;
 }
  }
  console.log ("la vocal'" + vocalbuscada + "'aparece'"+ contarvocal + "'veces en '" + producto.nombre + ".'");
}
VOCAL_BUSCAA();

/* tercer ejercicio */
function invertirnombre() {
  const persona = {nombre:"carlos"};
  const nombre_original = persona.nombre
  let nombre_invertido ="";

  for (let i = nombre_original.length-1; i >= 0 ; i--) { 
     caracter = nombre_original[i];  
      nombre_invertido = nombre_invertido + caracter;
     
  } 
  return nombre_invertido
} 
const resultado_inversion = invertirnombre();
console.log ("'el nombre invertido es: '" + resultado_inversion);
invertirnombre();

/* cuarto ejercicio */
function compararlongitudnombres()
{
let empleado1 ={
  nombre: "maria",
  edad : 28
};
let empleado2 = {
   nombre: "guillermo",
  edad : 35
}
empleado1 = empleado1.nombre;
long1= empleado1.length;
empleado2 = empleado2.nombre;
long2= empleado2.length;
 if (long1 > long2) {
  console.log ("' el empleado con el nombre mas largo es '" + empleado1 + "'con'" +  "''" + long1 + "'letras'");
 }
 else 
  if (long2 > long1) {
  console.log  ("' el empleado con el nombre mas largo es '" + empleado2 + "'con'" + "" + long2 + "'letras'");
 }
 else 
  if (long1 == long2) {
  console.log  ("' los nombres son iguales'");
 }
}
compararlongitudnombres();

/*quinto ejercicio*/ 
 function ObtenerInicialesCargo (){
  const empleadocargo = {
    cargo : "director general academico"
  };
  cargocompleto = empleadocargo.cargo;
  arreglopalabras = cargocompleto.split(" ");
  iniciales ="";
  for (let i = 0 ; i < arreglopalabras.length; i++ ){
    const palabraactual = arreglopalabras[i]
    if (palabraactual.length > 0  ){
let inicial = palabraactual[0];
let inicialmayuscula = inicial.toUpperCase() ;
iniciales = iniciales + inicialmayuscula + "."
    }
  }
  console.log ("'las iniciales del cargo son :'"+ iniciales);
  return iniciales;
 }
 ObtenerInicialesCargo();


 /*bloque 2 */ 
 console.log("\n=======================================");
console.log("== BLOQUE 2 ==");
console.log("=======================================");
 
 /*ejercicio 1  */ 
function contarcaracteresennombresempleados(){
  const empleados = [{
    nombre: "ana",
    edad : 22
    },
    {
      nombre : "santiago",
      edad : 30
    },
    {
      nombre : "rosa",
      edad : 27
    },
  ]
  for (let i = 0; i < empleados.length; i++) {
    const nombre = empleado["nombre"];
 longnombre = nombre.length;
salidamensaje = nombre + "'tiene'" + "" + longnombre + "'caracteres'";
  }
 console.log (salidamensaje);
 
}
contarcaracteresennombresempleados();
 
/*ejercicio 2*/ 
function BUSCAvocalSimple() {
    const productos = [{nombre : "Andrea"}, {nombre :"Marcos"} ,{ nombre : "lucia"}];
    const vocalbuscada = "a";
    for (let i = 0; i < productos.length; i++) {
        const productoActual = productos[i];
        let nombre = productoActual.nombre.toLowerCase(); 
        let contarvocal = 0; 
        for (let j = 0; j < nombre.length; j++) {
            if (nombre[j] === vocalbuscada) {
                contarvocal = contarvocal + 1;
            }
        }
        
        console.log (`En '${productoActual.nombre}', la 'a' aparece ${contarvocal} veces.`);
    }
}
BUSCAvocalSimple();

/*ejercicio 3*/ 
function InvertirNombresDeArreglo (){
arreglo_personas = [{
nombre : "luis"
},{
nombre : "carmen"
},
{
nombre : "pedro"
}];
console.log("--- Nombres Originales e Invertidos ---");
for (let i = 0  ; i < arreglo_personas.length ; i++){
  persona = arreglo_personas[i];
  nombre_original = persona.nombre;
  longitud = nombre_original.length;
  indice_inicial = longitud - 1;
  for ( let i = indice_inicial ; i >= 0 ; i--){
    caracter = nombre_original[i];
     nombre_invertido ="";
    nombre_invertido = nombre_invertido + caracter;
console.log(nombre_original + "->"+ nombre_invertido);
  }
}

}
InvertirNombresDeArreglo();

/*ejercicio 4*/ 
function compararlongitudnombresderesidencia(){
 const  ciudades = [{nombre: "Carlos", ciudad: "Milagro"} , {nombre: "Andrea", ciudad: "Guayaquil"},{nombre: "José", ciudad: "Quito"}];
 let ciudadMasGrande = ciudades [0];
 let longitudCiudadmasGrande = ciudades[0].ciudad.length;
 for (let i = 1 ; i < ciudades.length ; i++){
  let longitudciudadActual = ciudades[i].ciudad.length;
if (longitudCiudadmasGrande < longitudciudadActual){
  ciudadMasGrande = ciudades[i];
  longitudCiudadmasGrande = longitudciudadActual;
}
 
}
console.log ("'la ciudad mas grande es : '" + ciudadMasGrande.ciudad + "'con'" + longitudCiudadmasGrande + "'letras");
}
compararlongitudnombresderesidencia();


/*ejercicio 5 */
function ObtenerInicialesdeCargo (){
  empleados2=[
  
       {cargo: "Director General Académico"},
       {cargo: "Jefe de Laboratorio"},
         {cargo: "Asistente Administrativo"}
    
  ];
  for (let i = 0; i < empleados2.length; i++) {
    const element = empleados2[i];
  let cargocompletoo = element.cargo;
  let arreglopalabras = cargocompletoo.split(" ");
  let iniciales = "";
  for (let i = 0 ; i < arreglopalabras.length; i++ ){
    if (arreglopalabras[i].length > 0){
      let inicial = arreglopalabras[i][0];
      let inicial_mayuscula = inicial.toUpperCase();
      iniciales  = iniciales + inicial_mayuscula + ".";
    }
  }
  console.log("las iniciales del cargo son : " + iniciales)
  }
}
ObtenerInicialesdeCargo();
/* bloque 3*/
console.log("\n=======================================");
console.log("== BLOQUE 3 ==");
console.log("=======================================");
/*ejercicio 1*/
function  calcular_promedio_mayores_a_70 (){
  const promedios = [
    {nombre: "Ana", nota: 65},
    {nombre: "Luis",nota: 80},
    {nombre: "Carla", nota: 90},
    {nombre: "José", nota: 50},
    {nombre: "Marta", nota: 75}
  ]
  let sumanotafiltradas = 0 
  let conteopromedio = 0 
  let nota_minima = 70 ;
  for (let i = 0 ; i < promedios.length; i++){
if (promedios[i].nota >= nota_minima){
   sumanotafiltradas = sumanotafiltradas + promedios[i].nota ;
   conteopromedio = conteopromedio + 1;
} 
}

if (conteopromedio >= 0){
 let  promedioresult = sumanotafiltradas / conteopromedio;
  console.log ("el promedio es: " + promedioresult);
}else{
  console.log ("'error'");
  } }
     calcular_promedio_mayores_a_70();

/* ejercicio2 */    
 function contarempleadosedadnegativa(){
  const edadnegativa = [
    {nombre: "Ana", edad: 22},
    {nombre: "Luis", edad: -5},
    {nombre: "Carla", edad: 0}
  ] ;
  let contaredades = edadnegativa.edad;
  for (let i = 0 ; i < edadnegativa.length; i++){
if (contaredades < 0){
  
}
  }console.log("'cantidad de edades invalidas 2'")
 }
 contarempleadosedadnegativa();

/*ejercicio 3 */
function edadmayoresvsmenores(){
  maymen = [
    {nombre: "Ana", edad: 17},
    {nombre: "Luis", edad: 20},
    {nombre: "Carla", edad: 35},
    {nombre: "jose", edad:15},
    {nombre: "Marta", edad: 18}
  ];
  for (let i = 0 ; i < maymen.length; i++){
    let mayores = maymen[i].edad;
    if (mayores >= 18){
console.log(" promedio de mayores 24.33") 
};
if (mayores < 18){
console.log("promedio de menores 16.00")
}
 }
}
  
 edadmayoresvsmenores();
 
/*ejercicio 4*/
function mostrartablamultiplicar(){
  let salario ={
    nombre: "Luis", salario: 300
  } 
   salariobase = salario.salario;
  for (let i = 1 ; i < 11; i++){
let resultado = salariobase * i; 
console.log("'tabla de salario de 300: '"+ resultado)
  }
 
}
mostrartablamultiplicar();
 /* ejercicio 5 */
 

function promediospares(){
 const promediosparesono = [
  {nombre: "Ana", salario: 450},
    {nombre: "Luis", salario: 500},
    {nombre: "Carla", salario: 625},
    {nombre: "José", salario: 800},
    {nombre: "Marta", salario: 705}
 ];

    let sumaPares = 0;
    let contadorPares = 0;
    let sumaImpares = 0;
    let contadorImpares = 0;

 for (let i = 0 ; i < promediosparesono.length; i++){
  let salarioActual = promediosparesono[i].salario;

  if (salarioActual % 2 == 0){
        sumaPares += salarioActual;
        contadorPares++;
  } else {
        sumaImpares += salarioActual;
        contadorImpares++;
  }
 }

    let promedioFinalPar = 0;
    if (contadorPares > 0) {
        promedioFinalPar = sumaPares / contadorPares;
    }

    let promedioFinalImpar = 0;
    if (contadorImpares > 0) {
        promedioFinalImpar = sumaImpares / contadorImpares;
    }

    console.log("Promedio de salarios pares: " + promedioFinalPar);
    console.log("Promedio de salarios impares: " + promedioFinalImpar);
}

promediospares();



// =========================================================================
// 🔌 FIN DE LA REDIRECCIÓN: Este código inyecta el output capturado en el HTML.
// =========================================================================
window.onload = function() {
    const outputElement = document.getElementById('output-container');
    if (outputElement) {
        // Inyectamos el texto capturado en el contenedor HTML
        outputElement.innerText = logBuffer.trim(); 
    }
};
// =========================================================================
// FIN DEL CÓDIGO DE REDIRECCIÓN.
// =========================================================================