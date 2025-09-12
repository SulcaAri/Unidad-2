// Definir la clase Usuario
class Usuario {
    constructor(nombre, email, fechaNac) {
        this.nombre = nombre;
        this.email = email;
        this.fechaNac = new Date(fechaNac); // fechaNac en formato 'YYYY-MM-DD'
    }

    saludar() {
        console.log(`Hola, mi nombre es ${this.nombre} y mi email es ${this.email}`);
    }

    edad() {
        const hoy = new Date();
        let edad = hoy.getFullYear() - this.fechaNac.getFullYear();
        const mes = hoy.getMonth() - this.fechaNac.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < this.fechaNac.getDate())) {
            edad--;
        }
        return edad;
    }

    signoSolar() {
        const dia = this.fechaNac.getDate();
        const mes = this.fechaNac.getMonth() + 1;
        if ((mes == 3 && dia >= 21) || (mes == 4 && dia <= 19)) return "Aries";
        if ((mes == 4 && dia >= 20) || (mes == 5 && dia <= 20)) return "Tauro";
        if ((mes == 5 && dia >= 21) || (mes == 6 && dia <= 20)) return "Géminis";
        if ((mes == 6 && dia >= 21) || (mes == 7 && dia <= 22)) return "Cáncer";
        if ((mes == 7 && dia >= 23) || (mes == 8 && dia <= 22)) return "Leo";
        if ((mes == 8 && dia >= 23) || (mes == 9 && dia <= 22)) return "Virgo";
        if ((mes == 9 && dia >= 23) || (mes == 10 && dia <= 22)) return "Libra";
        if ((mes == 10 && dia >= 23) || (mes == 11 && dia <= 21)) return "Escorpio";
        if ((mes == 11 && dia >= 22) || (mes == 12 && dia <= 21)) return "Sagitario";
        if ((mes == 12 && dia >= 22) || (mes == 1 && dia <= 19)) return "Capricornio";
        if ((mes == 1 && dia >= 20) || (mes == 2 && dia <= 18)) return "Acuario";
        if ((mes == 2 && dia >= 19) || (mes == 3 && dia <= 20)) return "Piscis";
        return "Desconocido";
    }
}

// Crear un objeto de ejemplo
const usuario1 = new Usuario('Ariana Ortiz', 'ariana.ortiz@email.com', '2000-05-15');

// Mostrar en consola
usuario1.saludar();
console.log(`Tengo ${usuario1.edad()} años.`);
console.log(`Signo zodiacal: ${usuario1.signoSolar()}`);

// Mostrar en la página HTML
const infoDiv = document.getElementById('info');
if (infoDiv) {
    infoDiv.innerHTML = `
        <p><strong>Nombre:</strong> ${usuario1.nombre}</p>
        <p><strong>Email:</strong> ${usuario1.email}</p>
        <p><strong>Edad:</strong> ${usuario1.edad()} años</p>
        <p><strong>Signo zodiacal:</strong> ${usuario1.signoSolar()}</p>
    `;
}

// Herencia
class Empleado extends Usuario {
    constructor(nombre, email, fechaNac, cargo, sueldo) {
        super(nombre, email, fechaNac);
        this.cargo = cargo;
        this.sueldo = sueldo;
    }
    // Métodos
    saludar() {
        console.log(`Nombre: ${this.nombre}, Cargo: ${this.cargo}, Sueldo: $${this.sueldo}, Edad: ${this.edad()} años`);
    }
    mostrarInfo() {
        console.log(`Empleado: ${this.nombre}
Email: ${this.email}
Cargo: ${this.cargo}
Sueldo: $${this.sueldo}
Edad: ${this.edad()} años
Signo zodiacal: ${this.signoSolar()}`);
    }
}

// Ejemplo de uso
const empleado1 = new Empleado('Carlos Pérez', 'carlos.perez@email.com', '1995-08-20', 'Desarrollador', 25000);
empleado1.saludar();
empleado1.mostrarInfo();


// Clase base Usuario2
    class Usuario2 {
        constructor(nombre, email, fechaNac) {
            this.nombre = nombre;
            this.email = email;
            this.fechaNac = new Date(fechaNac + "T00:00:00"); // Evita problemas de formato
        }

        saludar() {
            console.log(`Hola, mi nombre es ${this.nombre} y mi email es ${this.email}`);
        }

        edad() {
            const hoy = new Date();
            let edad = hoy.getFullYear() - this.fechaNac.getFullYear();
            const mes = hoy.getMonth() - this.fechaNac.getMonth();
            if (mes < 0 || (mes === 0 && hoy.getDate() < this.fechaNac.getDate())) {
                edad--;
            }
            return edad;
        }

        signoSolar() {
            const dia = this.fechaNac.getDate();
            const mes = this.fechaNac.getMonth() + 1;

            if ((mes === 3 && dia >= 21) || (mes === 4 && dia <= 19)) return "Aries";
            if ((mes === 4 && dia >= 20) || (mes === 5 && dia <= 20)) return "Tauro";
            if ((mes === 5 && dia >= 21) || (mes === 6 && dia <= 20)) return "Géminis";
            if ((mes === 6 && dia >= 21) || (mes === 7 && dia <= 22)) return "Cáncer";
            if ((mes === 7 && dia >= 23) || (mes === 8 && dia <= 22)) return "Leo";
            if ((mes === 8 && dia >= 23) || (mes === 9 && dia <= 22)) return "Virgo";
            if ((mes === 9 && dia >= 23) || (mes === 10 && dia <= 22)) return "Libra";
            if ((mes === 10 && dia >= 23) || (mes === 11 && dia <= 21)) return "Escorpio";
            if ((mes === 11 && dia >= 22) || (mes === 12 && dia <= 21)) return "Sagitario";
            if ((mes === 12 && dia >= 22) || (mes === 1 && dia <= 19)) return "Capricornio";
            if ((mes === 1 && dia >= 20) || (mes === 2 && dia <= 18)) return "Acuario";
            if ((mes === 2 && dia >= 19) || (mes === 3 && dia <= 20)) return "Piscis";
            return "Desconocido";
        }
    }

    // Clase Estudiante que hereda de Usuario2
    class Estudiante extends Usuario2 {
        constructor(nombre, email, fechaNac, carrera, semestre) {
            super(nombre, email, fechaNac);
            this.carrera = carrera;
            this.semestre = semestre;
        }

        saludar() {
            console.log(`Hola, mi nombre es ${this.nombre}, estudio ${this.carrera} y estoy en el semestre ${this.semestre}.`);
        }

        mostrarInfo() {
            const info = `Estudiante: ${this.nombre}
Email: ${this.email}
Edad: ${this.edad()} años
Carrera: ${this.carrera}
Semestre: ${this.semestre}
Signo zodiacal: ${this.signoSolar()}`;
            console.log(info);
            return info;
        }
    }

    // ====== EJEMPLO DE USO ======
    const estudiante1 = new Estudiante("Carlos Ramírez", "carlos.ramirez@example.com", "1999-11-25", "Arquitectura", 6);

    estudiante1.saludar();       // Saludo personalizado
    estudiante1.mostrarInfo();   // Muestra toda la información
    console.log("Edad:", estudiante1.edad());
    console.log("Signo:", estudiante1.signoSolar());

    // Clase Animal
class Animal {
    constructor(nombreComun, nombreCientifico, habitat, alimentacion, locomocion, esperanzaVida, caracteristicas, distribucion) {
        this.nombreComun = nombreComun;
        this.nombreCientifico = nombreCientifico;
        this.habitat = habitat;
        this.alimentacion = alimentacion;
        this.locomocion = locomocion;
        this.esperanzaVida = esperanzaVida;
        this.caracteristicas = caracteristicas;
        this.distribucion = distribucion;
    }

    presentacion() {
        const info = `
🐾 Presentación del animal 🐾
Nombre común: ${this.nombreComun}
Nombre científico: ${this.nombreCientifico}
Hábitat: ${this.habitat}
Alimentación: ${this.alimentacion}
Locomoción: ${this.locomocion}
Esperanza de vida: ${this.esperanzaVida}
Características: ${this.caracteristicas}
Distribución geográfica: ${this.distribucion}
        `;
        console.log(info);
        return info;
    }
}

// ====== EJEMPLO ======
const tigre = new Animal(
    "Tigre de Bengala",
    "Panthera tigris tigris",
    "Selvas tropicales, bosques húmedos y praderas de la India, Nepal y Bangladés",
    "Carnívoro: principalmente ciervos, jabalíes y búfalos",
    "Se desplaza caminando y corriendo, es un excelente nadador",
    "10 a 15 años en estado salvaje",
    "Gran felino de pelaje anaranjado con rayas negras, fuerte, sigiloso y solitario",
    "Asia meridional, principalmente India y Bangladés"
);

// Mostrar la presentación
tigre.presentacion();

// Objeto polígono regular
const poligono = {
    nombre: "Hexágono regular",
    lados: 6,
    longitudLado: 5, // en cm

    // Perímetro = lados * longitud
    perimetro: function () {
        return this.lados * this.longitudLado;
    },

    // Área de un polígono regular: (Perímetro * apotema) / 2
    area: function () {
        const apotema = this.longitudLado / (2 * Math.tan(Math.PI / this.lados));
        return (this.perimetro() * apotema) / 2;
    },

    // Ángulo interior = ((n - 2) * 180) / n
    anguloInterior: function () {
        return ((this.lados - 2) * 180) / this.lados;
    },

    // Si lo convertimos en un prisma regular → volumen = área base * altura
    volumen: function (altura = 10) {
        return this.area() * altura;
    },

    // Superficie total del prisma: 2*Área base + Perímetro*altura
    superficiePrisma: function (altura = 10) {
        return (2 * this.area()) + (this.perimetro() * altura);
    },

    // Mostrar toda la info
    presentacion: function () {
        console.log(`
📐 Polígono: ${this.nombre}
Número de lados: ${this.lados}
Longitud de cada lado: ${this.longitudLado} cm
Perímetro: ${this.perimetro().toFixed(2)} cm
Área: ${this.area().toFixed(2)} cm²
Ángulo interior: ${this.anguloInterior().toFixed(2)}°
Volumen (como prisma de altura 10 cm): ${this.volumen(10).toFixed(2)} cm³
Superficie del prisma: ${this.superficiePrisma(10).toFixed(2)} cm²
        `);
    }
};

// Mostrar resultados
poligono.presentacion();
