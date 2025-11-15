"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientesService = void 0;
const common_1 = require("@nestjs/common");
let ClientesService = class ClientesService {
    clientes = [{
            id: "c1",
            nombre: "Juan Pérez",
            telefono: "1122334455",
            direccion: "Calle Falsa 123",
            email: "juan@mail.com",
            deuda: 0
        },
        {
            id: "c2",
            nombre: "María López",
            telefono: "221334455",
            direccion: "Av. Siempre Viva 742",
            email: "maria@mail.com",
            deuda: 2000
        }];
    getAll() {
        return this.clientes;
    }
    getById(id) {
        const cliente = this.clientes.find(c => c.id == id);
        if (!cliente)
            throw new common_1.NotFoundException('Cliente no encontrado');
        return cliente;
    }
    create(cliente) {
        let nuevoCliente = {
            "id": cliente.id,
            "nombre": cliente.nombre,
            "telefono": cliente.telefono,
            "direccion": cliente.direccion,
            "email": cliente.email,
            "deuda": cliente.deuda
        };
        this.clientes.push(nuevoCliente);
        return nuevoCliente;
    }
    update(id, data) {
        const index = this.clientes.findIndex(c => c.id == id);
        if (index == -1)
            throw new common_1.NotFoundException('Cliente no encontrado');
        this.clientes[index] = { ...this.clientes[index], ...data };
        return this.clientes[index];
    }
    delete(id) {
        const index = this.clientes.findIndex(c => c.id == id);
        if (index == -1)
            throw new common_1.NotFoundException('Cliente no encontrado');
        this.clientes.splice(index, 1);
        return { mensaje: 'Cliente eliminado' };
    }
};
exports.ClientesService = ClientesService;
exports.ClientesService = ClientesService = __decorate([
    (0, common_1.Injectable)()
], ClientesService);
//# sourceMappingURL=clientes.service.js.map