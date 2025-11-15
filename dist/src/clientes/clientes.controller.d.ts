import { ClientesService } from './clientes.service';
import { Cliente } from './clientesModel';
export declare class ClientesController {
    private readonly service;
    constructor(service: ClientesService);
    getAll(): Cliente[];
    getById(id: string): Cliente;
    create(cliente: Cliente): {
        id: string;
        nombre: string;
        telefono: string;
        direccion: string;
        email: string | undefined;
        deuda: number | undefined;
    };
    update(id: string, data: Partial<Cliente>): Cliente;
    delete(id: string): {
        mensaje: string;
    };
}
