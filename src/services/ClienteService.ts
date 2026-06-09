import { DatabaseService } from './DatabaseService';
import { ClienteModel } from '../models/ClienteModel';
import { ICliente } from '../types/interfaces';

export class ClienteService {
    private db:DatabaseService<ICliente>;

    //inicializar conexion a la collecion 'cliente'
    constructor() {
        this.db = new DatabaseService<ICliente>('clientes');
    }

    // crear nuevo cliente

    async crearCliente(datos: Omit<ICliente, 'id' | 'fechaRegistro' | 'activo'>): Promise<ClienteModel> {
        const cliente = new ClienteModel(
            datos.nombre,
            datos.email,
            datos.telefono,
            datos.direccion
        );
        
        //validar email
        if(!cliente.validarEmail()){
            throw new Error('Email no es valido');
        }

        // verificar email unico
        const existentes = await this.db.buscarPorCampo('email', datos.email);
        if(existentes.length > 0){
            throw new Error('Email ya registrado');
        }

        // guardar en base de datos
        await this.db.crear(cliente.toJSON());
        return cliente;
    }

    // obtener todos los clientes

    async obtenerTodos(): Promise<ClienteModel[]> {
        const clientes = await this.db.obtenerTodos();
        return clientes.map(c => ClienteModel.fromJSON(c));
    }

    //obtener cliente por ID
    async obtenerPorId(id: string): Promise<ClienteModel | null> {
        const cliente = await this.db.obtenerPorId(id);
        return cliente ? ClienteModel.fromJSON(cliente) : null;
    }

    // actualizar cliente
    async actualizarCliente(id: string, datos: Partial<ICliente>): Promise<ClienteModel | null> {
        const actualizado = await this.db.actualizar(id, datos);
        return actualizado ? ClienteModel.fromJSON(actualizado) : null;
    }

    // eliminar cliente
    async eliminarCliente(id: string): Promise<boolean> {
        return await this.db.actualizar(id,{activo: false} as any) !== null;
    }

    // buscar clientes activos
    async obtenerActivos(): Promise<ClienteModel[]> {
        const clientes = await this.db.buscarPorCampo('activo', true);
        return clientes.map(c => ClienteModel.fromJSON(c));
    }
}