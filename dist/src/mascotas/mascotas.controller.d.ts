import { MascotasService } from './mascotas.service';
import { Mascota } from './mascotasModel';
export declare class MascotasController {
    private readonly service;
    constructor(service: MascotasService);
    getAll(): Mascota[];
    getById(id: string): Mascota;
    getHistorial(id: string): {
        mascotaId: string;
        turnos: import("../turnos/turnosModel").Turno[];
        tratamientos: import("../tratamientos/tratamientosModel").Tratamiento[];
    };
    create(mascota: Mascota): Mascota;
    update(id: string, data: Partial<Mascota>): Mascota;
    delete(id: string): {
        mensaje: string;
    };
}
