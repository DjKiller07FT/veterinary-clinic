export interface ICliente {
    id: string;
    nombre: string;
    email: string;
    telefono: string;
    direccion: string;
    fechaRegistro: Date;
    activo: boolean;
}

export interface IMascota {
    id: string;
    nombre: string;
    especie: Especie;
    raza: string;
    edad: string;
    peso: number;
    clienteId: string;
    fechaRegistro: Date;
}

export interface IDoctor{
    id: string;
    nombre: string;
    especialidad: string;
    email: string;
    telefono: string;
    especialidades: string;
    horario: IHorario;
    activo: boolean;
}

export interface ICita {
    id: string;
    fecha: Date;
    hora: string;
    mascotaId: string;
    doctorId: string;
    motivo: string;
    estado: EstadoCita;
    diagnostico?: string;
    tratamiento?: string;
    costo: number;
}

export  interface IHistorialMedico {
    id: string;
    mascotaId: string;
    fecha: Date;
    tipo: 'vacuna'|'cirugia'|'consulta'|'tratamiento';
    descripcion: string;
    doctorId: string;
    medicamento?: string[];
    observaciones?: string;
}

export interface IInventario {
    id: string;
    producto: string;
    categoria: 'medicamento'|'alimento'|'accesorio'|'higiene';
    cantidad: number;
    precioUnitario: number;
    fechaVencimiento?: Date;
    stockMinimo: number;
}

export enum Especie {
    PERRO = 'perro',
    GATO = 'gato',
    AVE = 'ave',
    REPTIL = 'reptil',
    ROEDOR = 'roedor',
    OTRO = 'otro'
}

export enum EstadoCita {
    PENDIENTE = 'pendiente',
    CONFIRMADA = 'confirmada',
    CANCELADA = 'cancelada',
    COMPLETADA = 'completada',
    EN_PROGRESO = 'en_progreso'
}

export interface IHorario {
    lunes: string;
    martes: string;
    miercoles: string;
    jueves: string;
    viernes: string;
    sabado?: string;
    domingo?: string;
}