import { Request, Response } from 'express';
import { ClienteService } from '../services/ClienteService';

export class ClienteController {
    private clienteService: ClienteService;

    constructor() {
        this.clienteService = new ClienteService();
    }

    // CREATE: POST /api/clientes
    // crear un nuevo cliente

    crearCliente = async (req: Request, res: Response): Promise<void> => {
        try {
            // req.body contine los datos enviados en la peticion
            const cliente = await this.clienteService.crearCliente(req.body);

            // respondemos con el cliente creado y un status 201 (Created)
            res.status(201).json({
                success: true,
                data: cliente,
                message: 'Cliente creado exitosamente'
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error instanceof Error ? error.message : 'Error al crear el cliente',
            })
        }
    }

    /**
  * READ ALL: GET /api/clientes
  * Obtiene todos los clientes
  */
    obtenerTodos = async (req: Request, res: Response): Promise<void> => {
        try {
            const clientes = await this.clienteService.obtenerTodos();

            // 200 = OK (petición exitosa)
            res.status(200).json({
                success: true,
                data: clientes,
                total: clientes.length
            });
        } catch (error) {
            // 500 = Internal Server Error
            res.status(500).json({
                success: false,
                error: 'Error al obtener clientes'
            });
        }
    };
    /** 
     * READ: GET /api/clientes/:id
     * obtener un cliente por su id
     */

    obtenerPorId = async (req: Request, res: Response): Promise<void> => {
        try {
            // linea corregida para manejar casos donde req.params.id pueda ser un array (en caso de rutas con parámetros repetidos)
            const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

            const cliente = await this.clienteService.obtenerPorId(id);
            if (!cliente) {
                res.status(404).json({
                    success: false,
                    message: 'Cliente no encontrado'
                });
                return;
            }

            res.status(200).json({
                success: true,
                data: cliente,
                message: 'Cliente encontrado exitosamente'
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Error al obtener el cliente',
            })
        }
    }

    /**
     * UPDATE: PUT /api/clientes/:id
     * actualizar un cliente por su id
     */
    actualizarClientee = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

            const cliente = await this.clienteService.actualizarCliente(id, req.body);

            if (!cliente) {
                res.status(404).json({
                    success: false,
                    message: 'Cliente no encontrado'
                });
                return;
            }

            res.status(200).json({
                success: true,
                data: cliente,
                message: 'Cliente actualizado exitosamente'
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error instanceof Error ? error.message : 'Error al actualizar el cliente',
            });
        }
    }

    /** 
     * DELETE: DELETE /api/clientes/:id
     * eliminar un cliente (soft delete)
     */

    eliminarCliente = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

            const eliminado = await this.clienteService.eliminarCliente(id);

            if (!eliminado) {
                res.status(404).json({
                    success: false,
                    message: 'Cliente no encontrado'
                });
                return;
            }

            res.status(200).json({
                success: true,
                message: 'Cliente eliminado exitosamente'
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Error al eliminar el cliente',
            });
        }
    }
}