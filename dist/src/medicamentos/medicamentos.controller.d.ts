import { MedicamentosService } from './medicamentos.service';
import { Medicamento } from './medicamentosModel';
import { TratamientosService } from 'src/tratamientos/tratamientos.service';
export declare class MedicamentosController {
    private readonly service;
    private readonly tratamientosService;
    constructor(service: MedicamentosService, tratamientosService: TratamientosService);
    getAll(): Medicamento[];
    getById(id: string): Medicamento;
    create(m: Medicamento): Medicamento;
    agregarMed(id: string, medId: string): import("../tratamientos/tratamientosModel").Tratamiento;
    update(id: string, data: Partial<Medicamento>): Medicamento;
    delete(id: string): {
        mensaje: string;
    };
}
