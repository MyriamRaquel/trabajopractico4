let indice = 11
const contactos = [];
let huecos = 0

/* el objeto estaba aqui al comienzo.*/

const contacto = { 
  nombre: "",
  numerotelef: 0,
        recibecontacto: function () {
          contacto.nombre = prompt("Ingrese nombre y apellido")
          contacto.numerotelef = parseInt(prompt("Ingrese número telefónico"))
        },
        anadircontacto: function () {
          console.log(i)
          console.log(contacto.nombre)
          contactos.push({
            nombre: contacto.nombre,
            numerotelef: contacto.numerotelef,
          });
          /* contactos.push(contacto); */
          console.log("contactos[0])" + contactos[0])
          console.log("contactos[1])" + contactos[1])
          i++
          console.log(i)
        },
        agendallena: function () {
          if (i>10){
            alert("Ya no se pueden cargar más contactos")
          }
          else {
            huecos = 10 - i
            alert(`Se pueden ingresar ${huecos} contactos`)
          }
        },
        existecontacto: function (contactos, nombreingresado) {
          console.log("Paso por existe contacto")
          console.log(nombreingresado)
          console.log(contactos)
          /* existe = contactos.includes(nombreingresado) */
          /* if (contactos.includes(nombreingresado)){ */
          if (contactos[0]===nombreingresado){
                    alert("El contacto ya fue cargado")
                    indice = contactos.findIndex
                    console.log(`Nombre ${contacto.nombre}, Contacto ${contacto.numerotelef}`)
                  }
                  else {
                    console.log("paso por return false en existe contacto")
                    console.log(contactos)
                  };
                  console.log(indice)
                  return indice
        },
        listacontactos: function () {
          console.log("paso por listacontacto")
          contactos.forEach(p => console.log(`Nombre ${p.nombre}, Contacto ${p.numerotelef}`))
        },
        borracontactos: function () {
          console.log(indice)
          if (indice!=11){
            contactos.splice(indice, 1);
            alert("El contacto ha sido borrado" + contactos[indice])
          }
          
        }
}


let cantidad = prompt("Cuantos contactos telefónicos desea cargar?");
let i=0
do {
  if (cantidad ===null || cantidad > 10) {
    cantidad=10
    console.log(cantidad)
  }

/**/



/**/



  const opcion = prompt("Elige una opción:\n1. Añadir contacto \n2. Buscar contactos \n3. Eliminar contacto \n4. Listar contactos cargados");
  switch (opcion) {
    case "1":
        for (let j = 0; j < cantidad; j++) {
          contacto.agendallena( ) 
          contacto.recibecontacto()
          console.log("mirar acaa" + contacto.nombre)
          contacto.existecontacto(contactos, contacto.nombre); 
          contacto.anadircontacto()    
        }
        break;
    case "2":
        contacto.recibecontacto( )
        existe = contacto.existecontacto(contactos, contacto.nombre);
        if (existe!==11){
          contacto.listacontactos();
        }
        break;
    case "3":
        contacto.recibecontacto( )
        contacto.borracontactos();
      break;
    case "4":
        contacto.listacontactos();
      break;
    default:
      console.log("Opción no válida.");
      break;
  }
} while (confirm("¿Deseas continuar?"));