import {ICliente} from '../types/interfaces';
import {v4 as uuidv4} from 'uuid';

/** 
 * Se implemneta el patron modelo MVC
 * SOLID - solo maneja la logica de cliente
 */

export class ClienteModel implements ICliente {
    public id: string;
    public fechaRegistro: Date;
    public activo: boolean;

    constructor(
        public nombre: string,
        public email: string,
        public telefono: string,
        public direccion: string,
        id?: string // Parametro opcional
    ){
        // si no se proporciona ID, Generamos uno nuevo
        this.id = id || uuidv4();
        this.fechaRegistro = new Date();
        this.activo = true;
    }

    // metodo validar email
    validarEmail(): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(this.email);
    }

    //metodo para obtener nombre completo en mayusculas
    get nombreMayusculas(): string {
        return this.nombre.toUpperCase();
    }

    // metodo estatico para crear desde JSON

    static fromJSON(json: any): ClienteModel {
        const cliente = new ClienteModel(
            json.nombre,
            json.email,
            json.telefono,
            json.direccion,
            json.id // Pasamos el ID para mantenerlo
        );
        cliente.fechaRegistro = new Date(json.fechaRegistro);
        cliente.activo = json.activo;
        return cliente;
    }

    // convetir a objetos plano para guardar
    toJSON() : ICliente {
        return {
            id: this.id,
            nombre: this.nombre,
            email: this.email,
            telefono: this.telefono,
            direccion: this.direccion,
            fechaRegistro: this.fechaRegistro,
            activo: this.activo
        };
    }
}