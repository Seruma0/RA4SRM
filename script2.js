//Ejercicio 2

//----Apartado 6--------------------------------------------------------------------------------------------------------------------------------------------------

class Banco {

    constructor(nombre) { //Clase banco que recibe atributo nombre porparametro
        this.nombre = nombre;
        this.cuentas = {};
    }

    //----Apartado 7--------------------------------------------------------------------------------------------------------------------------------------------------

    crearCuenta(codigoCuenta, saldoCuenta = 0) {

        const patron = /^[0-5][0-9]{4}$/; //Patron para el codigo que tenga 5 digitos y estre entre 00001 y 59999

        if (!patron.test(codigoCuenta)) { //Error si el patron no se cumple
            console.error("Error: el código debe tener 5 dígitos del 00001 al 59999");
            return;
        }
        if (codigoCuenta in this.cuentas) { //Error en caso de que el codigo de cuenta ya exista
            console.error("Error: la cuenta ya existe");
            return;
        }
        //En caso de que todo vaya bien, establecemos el saldo de la cuenta
        this.cuentas[codigoCuenta] = saldoCuenta;

    }

    //----Apartado 8--------------------------------------------------------------------------------------------------------------------------------------------------

    actualizarCuenta(codigoCuenta, cantidad) {

        if (!(codigoCuenta in this.cuentas)) { //Error Si no hay ninguna cuenta con ese codigo
            console.error("Error: La cuenta no existe");
            return;
        } else { //Si la cuenta existe actualizamos el saldo
            return this.cuentas[codigoCuenta] += cantidad;
        }
    }

    //----Apartado 9--------------------------------------------------------------------------------------------------------------------------------------------------

    eliminarCuenta(codigoCuenta) {

        if (!(codigoCuenta in this.cuentas)) { //Error si no hay ninguna cuenta con ese codigo
            console.error("Error: La cuenta no existe");
            return;
        }
        if (this.cuentas[codigoCuenta] !== 0) { //Error si hay saldo en la cuenta
            console.error("Error: La cuenta tiene saldo pendiente");
            return;
        } else {
            delete this.cuentas[codigoCuenta]; //Elimina la cuenta
        }
    }

    //----Apartado 10--------------------------------------------------------------------------------------------------------------------------------------------------

    listarCuentas() {

        //Obtenemos el div del html para insertarle el listado
        let listadoBancos = document.getElementById('listadoBancos');

        //Añadimos el nombre del banco
        let bancos = `<h2>${this.nombre}</h2><hr>`;

        //Para cada cuenta en el banco creamos una lista ul
        for (let codigo in this.cuentas) {
            bancos += `<ul>${codigo} - ${this.cuentas[codigo]}€ </ul>`
        }
        //Insertamos todas las cuentas en el div
        listadoBancos.innerHTML = bancos;
    }


}

//----Ejemplos llamadas a metodos-----------------------------------------------------------------------------------------------------------------------------------------

//Creamos el banco y las cuentas igual que en el ejemplo

let bancoEjemplo = new Banco("BancoRaul")

bancoEjemplo.crearCuenta("11111", 55);
bancoEjemplo.crearCuenta("22222");          //Crea la cuenta con saldo 0 por defecto
bancoEjemplo.crearCuenta("33333", 66);

bancoEjemplo.listarCuentas();               //Escribe en el documento el listado actual de las cuentas

bancoEjemplo.eliminarCuenta("11111");            //Salta error por intentar eliminar cuenta con saldo

bancoEjemplo.actualizarCuenta("11111", -55);    //Actualizamos la cuenta para dejarla a 0 de saldo

bancoEjemplo.eliminarCuenta("11111");           //Ahora si nos permite eliminar la cuenta





