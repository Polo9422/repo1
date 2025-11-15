import { TratamientosService } from './tratamientos.service';
import { Tratamiento } from './tratamientosModel';
export declare class TratamientosController {
    private readonly service;
    constructor(service: TratamientosService);
    getAll(): Tratamiento[];
    getByMascota(mascotaId: string): Tratamiento[];
    getById(id: string): Tratamiento;
    create(t: Tratamiento): Tratamiento;
    update(id: string, data: Partial<Tratamiento>): Tratamiento;
    delete(id: string): {
        mensaje: string;
    };
}
