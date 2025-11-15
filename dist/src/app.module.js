"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const clientes_service_1 = require("./clientes/clientes.service");
const clientes_controller_1 = require("./clientes/clientes.controller");
const mascotas_service_1 = require("./mascotas/mascotas.service");
const mascotas_controller_1 = require("./mascotas/mascotas.controller");
const medicamentos_service_1 = require("./medicamentos/medicamentos.service");
const medicamentos_controller_1 = require("./medicamentos/medicamentos.controller");
const tratamientos_service_1 = require("./tratamientos/tratamientos.service");
const tratamientos_controller_1 = require("./tratamientos/tratamientos.controller");
const turnos_service_1 = require("./turnos/turnos.service");
const turnos_controller_1 = require("./turnos/turnos.controller");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [],
        controllers: [app_controller_1.AppController, clientes_controller_1.ClientesController, mascotas_controller_1.MascotasController, medicamentos_controller_1.MedicamentosController, tratamientos_controller_1.TratamientosController, turnos_controller_1.TurnosController],
        providers: [app_service_1.AppService, clientes_service_1.ClientesService, mascotas_service_1.MascotasService, medicamentos_service_1.MedicamentosService, tratamientos_service_1.TratamientosService, turnos_service_1.TurnosService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map