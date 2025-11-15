import { Mascota } from './mascotasModel';
import { TratamientosService } from 'src/tratamientos/tratamientos.service';
import { TurnosService } from 'src/turnos/turnos.service';
export declare class MascotasService {
    private readonly turnosService;
    private readonly tratamientosService;
    private mascotas;
    constructor(turnosService: TurnosService, tratamientosService: TratamientosService);
    getAll(): Mascota[];
    getById(id: string): Mascota;
    create(mascotas: Mascota): Mascota;
    update(id: string, data: Partial<Mascota>): Mascota;
    delete(id: string): {
        mensaje: string;
    };
    getHistorial(mascotaId: string): {
        mascotaId: string;
        turnos: import("../turnos/turnosModel").Turno[];
        tratamientos: import("../tratamientos/tratamientosModel").Tratamiento[];
    };
}
