var selector = document.getElementById("deptoselect");
const botonLimpiar = document.getElementById("btn-limpiar");
var card = document.getElementById("infoCard");
var imagen = document.getElementById("deptoimg");
var nombre = document.getElementById("deptNombre");
var descripcion = document.getElementById("deptDesc");
var cabecera = document.getElementById("cabecera");
var extensión = document.getElementById("exten");
var poblacion = document.getElementById("pobla");
var clima = document.getElementById("clima");
var lugar = document.getElementById("lugarTuris");

card.style.display = "none";

selector.addEventListener("change", function () {
  var opcion = selector.value;
  if (opcion === "aVerapaz") {
    imagen.src = "img/altaverapaz.jpg";
    nombre.innerHTML = "Alta Verapaz";
    descripcion.innerHTML = "Alta Verapaz es un departamento de Guatemala, ubicado en la región norte del país. Es conocido por su exuberante vegetación, ríos y cascadas, así como por su rica cultura y tradiciones.";
    cabecera.innerHTML = "Cabecera: Cobán";
    extensión.innerHTML = "Extensión: 8,686 km²";
    poblacion.innerHTML = "Población: 1.4 millones (aprox.)";
    clima.innerHTML = "Clima: varía entre cálido húmedo en las partes bajas y templado en las zonas altas";
    lugar.innerHTML = "Lugares turísticos: Semuc Champey, Grutas de Lanquín, Biotopo del Quetzal";

    card.style.display = "block";

  } else if (opcion === "bVerapaz") { 
    imagen.src="img/bajaverapaz.jpg";
    nombre.innerHTML = "Baja Verapaz";
    descripcion.innerHTML = "Baja Verapaz es un departamento de Guatemala, ubicado en la región central del país. Es conocido por su belleza natural, incluyendo ríos, montañas y reservas naturales.";
    cabecera.innerHTML = "Cabecera: Salamá";
    extensión.innerHTML = "Extensión: 3,124 km²";
    poblacion.innerHTML = "Población: 360,693 habitantes (aprox.)";
    clima.innerHTML = "Clima: predomina semicálido y templado";
    lugar.innerHTML = "Lugares turísticos: Salto de Chilascó, Biotipo del Quetzal";

    card.style.display = "block";

  } else if (opcion === "chima") {
    imagen.src="img/chimaltenango.webp";
    nombre.innerHTML = "Chimaltenango";
    descripcion.innerHTML = "Chimaltenango es un departamento de Guatemala, ubicado en la región sur del país. Es conocido por su rica historia, arquitectura colonial y paisajes naturales.";
    cabecera.innerHTML = "Cabecera: Chimaltenango";
    extensión.innerHTML = "Extensión: 1,979 km²";
    poblacion.innerHTML = "Población: 615,776 habitantes (aprox.)";
    clima.innerHTML = "Clima: predominantemente templado y frío";
    lugar.innerHTML = "Lugares turísticos: Ruinas de Iximche, Los Aposentos, Mixco Viejo";

    card.style.display = "block";

  } else if (opcion === "chiqui") {
    imagen.src="img/chiquimula.jpg";
    nombre.innerHTML = "Chiquimula";
    descripcion.innerHTML = "Chiquimula es un departamento de Guatemala, ubicado en la región oriental del país. Es conocido por su producción agrícola y su cercanía a la frontera con Honduras.";
    cabecera.innerHTML = "Cabecera: Chiquimula";
    extensión.innerHTML = "Extensión: 2,376 km²";
    poblacion.innerHTML = "Población: 415,000 habitantes (aprox.)";
    clima.innerHTML = "Clima: predominantemente cálido y seco";
    lugar.innerHTML = "Lugares turísticos: Basílica del Santo Cristo de Esquipulas, Cuevas de Candelaria";
    
    card.style.display = "block";

  } else if (opcion === "guate") {
    imagen.src="img/guatemala.jpg";
    nombre.innerHTML = "Guatemala";
    descripcion.innerHTML = "Guatemala es un departamento de Guatemala, ubicado en la región central del país. Es conocido por ser el centro político, económico y cultural del país.";
    cabecera.innerHTML = "Cabecera: Ciudad de Guatemala";
    extensión.innerHTML = "Extensión: 228 km²";
    poblacion.innerHTML = "Población: 1.2 millones (aprox.)";
    clima.innerHTML = "Clima: varía entre templado y cálido";
    lugar.innerHTML = "Lugares turísticos: Centro Histórico de la Ciudad de Guatemala, Mercado Central, Museo Nacional de Arqueología y Etnología";

    card.style.display = "block";
  } else if (opcion ==="elProg") {
    imagen.src="img/elprogreso.jpg";
    nombre.innerHTML = "El Progreso";
    descripcion.innerHTML = "El Progreso es un departamento de Guatemala, ubicado en la región norte del país. Es conocido por su belleza natural y su rica cultura.";
    cabecera.innerHTML = "Cabecera: Guastatoya";
    extensión.innerHTML = "Extensión: 1,922 km²";
    poblacion.innerHTML = "Población: 198,000 habitantes (aprox.)";
    clima.innerHTML = "Clima: predomina seco, cálido, semiárido";
    lugar.innerHTML = "Lugares turísticos: Parque arqueológico de Guaytán, Iglesia de San Cristóbal Acasaguastlán";

    card.style.display = "block";

  } else if (opcion ==="escuintla") {
    imagen.src="img/escuintla.jpg";
    nombre.innerHTML = "Escuintla";
    descripcion.innerHTML = "Escuintla es un departamento de Guatemala, ubicado en la región sur del país. Es conocido por su producción agrícola, especialmente de caña de azúcar y banano.";
    cabecera.innerHTML = "Cabecera: Escuintla";
    extensión.innerHTML = "Extensión: 4,384 km²";
    poblacion.innerHTML = "Población: 854,115 habitantes (aprox.)";
    clima.innerHTML = "Clima: cálido y húmedo";
    lugar.innerHTML = "Lugares turísticos: Parque Nacional Sipacate-Naranjo, Playa Monterrico, Volcán de Pacaya";

    card.style.display = "block";

  } else if (opcion === "huehue") {
    imagen.src = "img/huehuetenango.jpg";
    nombre.innerHTML = "Huehuetenango";
    descripcion.innerHTML = "Huehuetenango es un departamento de Guatemala, ubicado en la región occidental del país. Es conocido por su diversidad cultural, paisajes montañosos y sitios arqueológicos.";
    cabecera.innerHTML = "Cabecera: Huehuetenango";
    extensión.innerHTML = "Extensión: 7,400 km²";
    poblacion.innerHTML = "Población: 1.25 millones (aprox.)";
    clima.innerHTML = "Clima: varía entre templado y frío en las zonas altas, y cálido en las partes bajas";
    lugar.innerHTML = "Lugares turísticos: Mirador Juan Dieguez Olaverr, Cuchumatanes, Cenotes de Candelaria";

    card.style.display = "block";

  } else if (opcion === "izabal") {
    imagen.src = "img/izabal.jpg";
    nombre.innerHTML = "Izabal";
    descripcion.innerHTML = "Izabal es un departamento de Guatemala, ubicado en la región oriental del país. Es conocido por su belleza natural, incluyendo lagos, ríos y playas en el Caribe.";
    cabecera.innerHTML = "Cabecera: Puerto Barrios";
    extensión.innerHTML = "Extensión: 9,038 km²";
    poblacion.innerHTML = "Población: 450,000 habitantes (aprox.)";
    clima.innerHTML = "Clima: cálido y húmedo";
    lugar.innerHTML = "Lugares turísticos: Castillo de San Felipe de Lara, Río Dulce";

    card.style.display = "block";
  } else if (opcion === "jalapa") {
    imagen.src = "img/jalapa.jpg";
    nombre.innerHTML = "Jalapa";
    descripcion.innerHTML = "Jalapa es un departamento de Guatemala, ubicado en la región sur del país. Es conocido por su producción agrícola y su cercanía a la capital.";
    cabecera.innerHTML = "Cabecera: Jalapa";
    extensión.innerHTML = "Extensión: 2,063 km²";
    poblacion.innerHTML = "Población: 342,000 habitantes (aprox.)";
    clima.innerHTML = "Clima: templado y cálido";
    lugar.innerHTML = "Lugares turísticos: Parque Nacional Jalapa, Laguna de Ayarza";

    card.style.display = "block";
  } else if (opcion === "jutiapa") {
    imagen.src = "img/jutiapa.jpg";
    nombre.innerHTML = "Jutiapa";
    descripcion.innerHTML = "Jutiapa es un departamento de Guatemala, ubicado en la región sur del país. Es conocido por su producción agrícola y su cercanía a la frontera con El Salvador.";
    cabecera.innerHTML = "Cabecera: Jutiapa";
    extensión.innerHTML = "Extensión: 3,219 km²";
    poblacion.innerHTML = "Población: 488,000 habitantes (aprox.)";
    clima.innerHTML = "Clima: cálido y seco";
    lugar.innerHTML = "Lugares turísticos: Parque Nacional Cerro El Baúl, Laguna de Ayarza";

    card.style.display = "block";
  } else if (opcion === "peten") {
  imagen.src = "img/peten.jpg";
    nombre.innerHTML = "Petén";
    descripcion.innerHTML = "Petén es un departamento de Guatemala, ubicado en la región norte del país. Es conocido por su riqueza arqueológica, selvas tropicales y biodiversidad.";
    cabecera.innerHTML = "Cabecera: Flores";
    extensión.innerHTML = "Extensión: 35,854 km²";
    poblacion.innerHTML = "Población: 600,000 habitantes (aprox.)";
    clima.innerHTML = "Clima: cálido y húmedo";
    lugar.innerHTML = "Lugares turísticos: Tikal, Yaxhá, Laguna del Tigre";

    card.style.display = "block";
  } else if (opcion === "quetz") {
    imagen.src = "img/quetzaltenango.jpg";
    nombre.innerHTML = "Quetzaltenango";
    descripcion.innerHTML = "Quetzaltenango es un departamento de Guatemala, ubicado en la región occidental del país. Es conocido por su riqueza cultural, arquitectura colonial y paisajes montañosos.";
    cabecera.innerHTML = "Cabecera: Quetzaltenango";
    extensión.innerHTML = "Extensión: 1,951 km²";
    poblacion.innerHTML = "Población: 800,000 habitantes (aprox.)";
    clima.innerHTML = "Clima: templado y frío";
    lugar.innerHTML = "Lugares turísticos: Fuentes Georginas, Cerro El Baúl, Centro Histórico de Quetzaltenango";

    card.style.display = "block";
  } else if (opcion === "quiche") {
    imagen.src = "img/quiche.jpg";
    nombre.innerHTML = "Quiché";
    descripcion.innerHTML = "Quiché es un departamento de Guatemala, ubicado en la región occidental del país. Es conocido por su riqueza cultural, tradiciones mayas y paisajes montañosos.";
    cabecera.innerHTML = "Cabecera: Santa Cruz del Quiché";
    extensión.innerHTML = "Extensión: 8,378 km²";
    poblacion.innerHTML = "Población: 800,000 habitantes (aprox.)";
    clima.innerHTML = "Clima: templado y frío";
    lugar.innerHTML = "Lugares turísticos: Laguna de Lemoa, Parque Nacional Las Victorias";

    card.style.display = "block";
  } else if (opcion === "reta") {
    imagen.src = "img/retahuleu.jpg";
    nombre.innerHTML = "Retalhuleu";
    descripcion.innerHTML = "Retalhuleu es un departamento de Guatemala, ubicado en la región suroccidental del país. Es conocido por su producción agrícola y su cercanía a la costa del Pacífico.";
    cabecera.innerHTML = "Cabecera: Retalhuleu";
    extensión.innerHTML = "Extensión: 1,856 km²";
    poblacion.innerHTML = "Población: 350,000 habitantes (aprox.)";
    clima.innerHTML = "Clima: cálido y húmedo";
    lugar.innerHTML = "Lugares turísticos: Xetulul, Parque Acuático Xocomil, Ruinas de Takalik Abaj";

    card.style.display = "block";
  }else if (opcion === "saca") {

    imagen.src = "img/sacatepequez.jpg";
    nombre.innerHTML = "Sacatepéquez";
    descripcion.innerHTML = "Sacatepéquez es un departamento de Guatemala, ubicado en la región central del país. Es conocido por su riqueza cultural, arquitectura colonial y paisajes montañosos.";
    cabecera.innerHTML = "Cabecera: Antigua Guatemala";
    extensión.innerHTML = "Extensión: 465 km²";
    poblacion.innerHTML = "Población: 300,000 habitantes (aprox.)";
    clima.innerHTML = "Clima: templado y fresco";
    lugar.innerHTML = "Lugares turísticos: Antigua Guatemala, Volcán de Agua, Cerro de la Cruz";

    card.style.display = "block";
  }else if (opcion === "sanMarcos") {

    imagen.src = "img/sanmarcos.jpg";
    nombre.innerHTML = "San Marcos";
    descripcion.innerHTML = "San Marcos es un departamento de Guatemala, ubicado en la región occidental del país. Es conocido por su producción agrícola, especialmente de café y caña de azúcar.";
    cabecera.innerHTML = "Cabecera: San Marcos";
    extensión.innerHTML = "Extensión: 3,791 km²";
    poblacion.innerHTML = "Población: 1 millón (aprox.)";
    clima.innerHTML = "Clima: varía entre cálido y templado";
    lugar.innerHTML = "Lugares turísticos: Volcán Tajumulco, Fuentes Georginas, Parque Nacional Tacaná";

    card.style.display="block";

  }else if (opcion === "santaR") {

    imagen.src = "img/santarosa.jpg";
    nombre.innerHTML = "Santa Rosa";
    descripcion.innerHTML = "Santa Rosa es un departamento de Guatemala, ubicado en la región sur del país. Es conocido por su producción agrícola y su cercanía a la costa del Pacífico.";
    cabecera.innerHTML = "Cabecera: Cuilapa";
    extensión.innerHTML = "Extensión: 2,295 km²";
    poblacion.innerHTML = "Población: 400,000 habitantes (aprox.)";
    clima.innerHTML = "Clima: cálido y húmedo";
    lugar.innerHTML = "Lugares turísticos: Parque Nacional Sipacate-Naranjo, Volcán Tecuamburro";

    card.style.display="block";
  }else if (opcion === "solo") {
imgen.src = "img/solola.jpg";
    nombre.innerHTML = "Sololá";
    descripcion.innerHTML = "Sololá es un departamento de Guatemala, ubicado en la región occidental del país. Es conocido por su belleza natural, incluyendo el Lago de Atitlán y sus alrededores.";
    cabecera.innerHTML = "Cabecera: Sololá";
    extensión.innerHTML = "Extensión: 1,061 km²";
    poblacion.innerHTML = "Población: 300,000 habitantes (aprox.)";
    clima.innerHTML = "Clima: templado y fresco";
    lugar.innerHTML = "Lugares turísticos: Lago de Atitlán, Volcán San Pedro, Chichicastenango";

    card.style.display="block";
  }else if (opcion === "suchi") {

    imagen.src = "img/suchitepequez.jpg";
    nombre.innerHTML = "Suchitepéquez";
    descripcion.innerHTML = "Suchitepéquez es un departamento de Guatemala, ubicado en la región suroccidental del país. Es conocido por su producción agrícola, especialmente de caña de azúcar y café.";
    cabecera.innerHTML = "Cabecera: Mazatenango";
    extensión.innerHTML = "Extensión: 2,510 km²";
    poblacion.innerHTML = "Población: 400,000 habitantes (aprox.)";
    clima.innerHTML = "Clima: cálido y húmedo";
    lugar.innerHTML = "Lugares turísticos: Playa Sipacate, Volcán Chicabal, Laguna de Ayarza";

    card.style.display="block";
  } else if (opcion === "toto") { 

    imagen.src = "img/totonicapan.jpg";
    nombre.innerHTML = "Totonicapán";
    descripcion.innerHTML = "Totonicapán es un departamento de Guatemala, ubicado en la región occidental del país. Es conocido por su riqueza cultural, tradiciones mayas y paisajes montañosos.";
    cabecera.innerHTML = "Cabecera: Totonicapán";
    extensión.innerHTML = "Extensión: 1,125 km²";
    poblacion.innerHTML = "Población: 300,000 habitantes (aprox.)";
    clima.innerHTML = "Clima: templado y fresco";
    lugar.innerHTML = "Lugares turísticos: Volcán Tajumulco, Parque Nacional Tacaná, Laguna de Chicabal";

    card.style.display="block";
  } else if (opcion === "zacapa") {
    imagen.src = "img/zacapa.jpg";
    nombre.innerHTML = "Zacapa";
    descripcion.innerHTML = "Zacapa es un departamento de Guatemala, ubicado en la región oriental del país. Es conocido por su producción agrícola, especialmente de caña de azúcar y tabaco.";
    cabecera.innerHTML = "Cabecera: Zacapa";
    extensión.innerHTML = "Extensión: 2,376 km²";
    poblacion.innerHTML = "Población: 200,000 habitantes (aprox.)";
    clima.innerHTML = "Clima: cálido y seco";
    lugar.innerHTML = "Lugares turísticos: Parque Nacional Sierra de las Minas, Río Hondo";
    
    card.style.display = "block";
  }
});

botonLimpiar.addEventListener("click", function () {
  selector.value = "";
  card.style.display = "none";
});