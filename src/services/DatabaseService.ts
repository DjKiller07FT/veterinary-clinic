// src/services/DatabaseService.ts
import * as fs from 'fs';
import * as path from 'path';

/**
 * Clase DatabaseService - Maneja operaciones CRUD con JSON
 * SOLID: Dependency Inversion - Depende de abstracciones, no de implementaciones
 */
export class DatabaseService<T extends { id: string }> {
    private filePath: string;
    private data: T[] = [];

    constructor(collectionName: string) {
        // Crear ruta al archivo JSON
        this.filePath = path.join(__dirname, '../../data', `${collectionName}.json`);
        this.cargarDatos();
    }

    /**
     * Cargar datos desde archivo JSON
     * Si no existe, crea uno vacío
     */
    private cargarDatos(): void {
        try {
            // Verificar si el directorio existe
            const dir = path.dirname(this.filePath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }

            // Verificar si el archivo existe
            if (fs.existsSync(this.filePath)) {
                const rawData = fs.readFileSync(this.filePath, 'utf-8');
                this.data = JSON.parse(rawData);
            } else {
                // Crear archivo vacío
                this.guardarDatos();
            }
        } catch (error) {
            console.error(`Error al cargar datos de ${this.filePath}:`, error);
            this.data = [];
        }
    }

    /**
     * Guardar datos en archivo JSON
     */
    private guardarDatos(): void {
        try {
            const jsonData = JSON.stringify(this.data, null, 2);
            fs.writeFileSync(this.filePath, jsonData, 'utf-8');
        } catch (error) {
            console.error(`Error al guardar datos en ${this.filePath}:`, error);
            throw new Error('No se pudieron guardar los datos');
        }
    }

    /**
     * CREATE: Agregar nuevo registro
     */
    async crear(item: T): Promise<T> {
        this.data.push(item);
        this.guardarDatos();
        return item;
    }

    /**
     * READ: Obtener todos los registros
     */
    async obtenerTodos(): Promise<T[]> {
        return [...this.data]; // Retornar copia para evitar mutaciones
    }

    /**
     * READ: Obtener registro por ID
     */
    async obtenerPorId(id: string): Promise<T | undefined> {
        return this.data.find(item => item.id === id);
    }

    /**
     * UPDATE: Actualizar registro existente
     */
    async actualizar(id: string, datosActualizados: Partial<T>): Promise<T | null> {
        const index = this.data.findIndex(item => item.id === id);

        if (index === -1) {
            return null;
        }

        // Combinar datos existentes con actualizaciones
        this.data[index] = { ...this.data[index], ...datosActualizados };
        this.guardarDatos();

        return this.data[index];
    }

    /**
     * DELETE: Eliminar registro por ID
     */
    async eliminar(id: string): Promise<boolean> {
        const index = this.data.findIndex(item => item.id === id);

        if (index === -1) {
            return false;
        }

        this.data.splice(index, 1); // Eliminar elemento del array
        this.guardarDatos();

        return true;
    }

    /**
     * Búsqueda por campo específico
     */
    async buscarPorCampo(campo: keyof T, valor: any): Promise<T[]> {
        return this.data.filter(item => item[campo] === valor);
    }

    /**
     * Búsqueda avanzada con múltiples criterios
     */
    async buscarAvanzado(criterios: Partial<T>): Promise<T[]> {
        return this.data.filter(item => {
            return Object.entries(criterios).every(([key, value]) => {
                return item[key as keyof T] === value;
            });
        });
    }

    /**
     * Contar registros
     */
    async contar(): Promise<number> {
        return this.data.length;
    }
}
