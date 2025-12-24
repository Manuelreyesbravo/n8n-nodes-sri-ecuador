"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SriEcuadorApi = void 0;
class SriEcuadorApi {
    constructor() {
        this.name = 'sriEcuadorApi';
        this.displayName = 'SRI Ecuador / Facturación Electrónica';
        this.documentationUrl = 'https://datil.co/docs';
        this.properties = [
            {
                displayName: 'Proveedor de Facturación',
                name: 'provider',
                type: 'options',
                options: [
                    { name: 'Datil', value: 'datil' },
                    { name: 'Facturación EC', value: 'facturacionec' },
                    { name: 'Solo Funciones Locales (sin emisión)', value: 'none' },
                ],
                default: 'none',
            },
            {
                displayName: 'API Key Datil',
                name: 'datilApiKey',
                type: 'string',
                typeOptions: { password: true },
                default: '',
                displayOptions: { show: { provider: ['datil'] } },
            },
            {
                displayName: 'Ambiente Datil',
                name: 'datilEnvironment',
                type: 'options',
                options: [
                    { name: 'Pruebas', value: 'test' },
                    { name: 'Producción', value: 'production' },
                ],
                default: 'test',
                displayOptions: { show: { provider: ['datil'] } },
            },
            {
                displayName: 'API Key Facturación EC',
                name: 'facturacionecApiKey',
                type: 'string',
                typeOptions: { password: true },
                default: '',
                displayOptions: { show: { provider: ['facturacionec'] } },
            },
            {
                displayName: 'RUC Emisor',
                name: 'rucEmisor',
                type: 'string',
                default: '',
                placeholder: '1790012345001',
                displayOptions: { hide: { provider: ['none'] } },
            },
        ];
        this.test = {
            request: {
                baseURL: 'https://api.exchangerate-api.com',
                url: '/v4/latest/USD',
                method: 'GET',
            },
        };
    }
}
exports.SriEcuadorApi = SriEcuadorApi;
