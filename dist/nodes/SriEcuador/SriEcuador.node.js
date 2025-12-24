"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SriEcuador = void 0;
// Coeficientes para validación de cédula/RUC Ecuador
const coeficientesCedula = [2, 1, 2, 1, 2, 1, 2, 1, 2];
// Funciones Cédula
function validarCedula(cedula) {
    const cedulaLimpia = cedula.replace(/[-\s]/g, '');
    if (!/^\d{10}$/.test(cedulaLimpia)) {
        return { valido: false, cedula: cedulaLimpia, tipo: 'Cédula', mensaje: 'Cédula debe tener 10 dígitos' };
    }
    // Validar código de provincia (01-24)
    const provincia = parseInt(cedulaLimpia.substring(0, 2));
    if (provincia < 1 || provincia > 24) {
        return { valido: false, cedula: cedulaLimpia, tipo: 'Cédula', mensaje: 'Código de provincia inválido' };
    }
    // Validar tercer dígito (0-5 para personas naturales)
    const tercerDigito = parseInt(cedulaLimpia.charAt(2));
    if (tercerDigito > 5) {
        return { valido: false, cedula: cedulaLimpia, tipo: 'Cédula', mensaje: 'Tercer dígito inválido para cédula' };
    }
    // Calcular dígito verificador (módulo 10)
    let suma = 0;
    for (let i = 0; i < 9; i++) {
        let valor = parseInt(cedulaLimpia.charAt(i)) * coeficientesCedula[i];
        if (valor > 9)
            valor -= 9;
        suma += valor;
    }
    const digitoCalculado = suma % 10 === 0 ? 0 : 10 - (suma % 10);
    const digitoIngresado = parseInt(cedulaLimpia.charAt(9));
    if (digitoCalculado !== digitoIngresado) {
        return { valido: false, cedula: cedulaLimpia, tipo: 'Cédula', mensaje: 'Dígito verificador inválido' };
    }
    return { valido: true, cedula: cedulaLimpia, tipo: 'Cédula - Persona Natural', mensaje: 'Cédula válida' };
}
// Funciones RUC
function validarRuc(ruc) {
    const rucLimpio = ruc.replace(/[-\s]/g, '');
    if (!/^\d{13}$/.test(rucLimpio)) {
        return { valido: false, ruc: rucLimpio, tipo: 'RUC', mensaje: 'RUC debe tener 13 dígitos' };
    }
    // Validar código de provincia (01-24 o 30 para extranjeros)
    const provincia = parseInt(rucLimpio.substring(0, 2));
    if ((provincia < 1 || provincia > 24) && provincia !== 30) {
        return { valido: false, ruc: rucLimpio, tipo: 'RUC', mensaje: 'Código de provincia inválido' };
    }
    // Determinar tipo de RUC por tercer dígito
    const tercerDigito = parseInt(rucLimpio.charAt(2));
    let tipo = 'RUC';
    if (tercerDigito >= 0 && tercerDigito <= 5) {
        // RUC Persona Natural - validar como cédula + 001
        const cedula = rucLimpio.substring(0, 10);
        const establecimiento = rucLimpio.substring(10);
        if (establecimiento === '000') {
            return { valido: false, ruc: rucLimpio, tipo: 'RUC', mensaje: 'Código de establecimiento inválido' };
        }
        const validacionCedula = validarCedula(cedula);
        if (!validacionCedula.valido) {
            return { valido: false, ruc: rucLimpio, tipo: 'RUC', mensaje: 'RUC con cédula base inválida' };
        }
        tipo = 'RUC - Persona Natural';
    }
    else if (tercerDigito === 6) {
        // RUC Entidad Pública
        tipo = 'RUC - Entidad Pública';
        // Validar módulo 11 para públicas
        const coeficientes = [3, 2, 7, 6, 5, 4, 3, 2];
        let suma = 0;
        for (let i = 0; i < 8; i++) {
            suma += parseInt(rucLimpio.charAt(i)) * coeficientes[i];
        }
        const resto = suma % 11;
        const digitoCalculado = resto === 0 ? 0 : 11 - resto;
        if (digitoCalculado !== parseInt(rucLimpio.charAt(8))) {
            return { valido: false, ruc: rucLimpio, tipo: tipo, mensaje: 'Dígito verificador inválido' };
        }
    }
    else if (tercerDigito === 9) {
        // RUC Persona Jurídica (Sociedad)
        tipo = 'RUC - Persona Jurídica';
        // Validar módulo 11 para jurídicas
        const coeficientes = [4, 3, 2, 7, 6, 5, 4, 3, 2];
        let suma = 0;
        for (let i = 0; i < 9; i++) {
            suma += parseInt(rucLimpio.charAt(i)) * coeficientes[i];
        }
        const resto = suma % 11;
        const digitoCalculado = resto === 0 ? 0 : 11 - resto;
        if (digitoCalculado !== parseInt(rucLimpio.charAt(9))) {
            return { valido: false, ruc: rucLimpio, tipo: tipo, mensaje: 'Dígito verificador inválido' };
        }
    }
    else {
        return { valido: false, ruc: rucLimpio, tipo: 'RUC', mensaje: 'Tercer dígito inválido' };
    }
    return { valido: true, ruc: rucLimpio, tipo, mensaje: 'RUC válido' };
}
function formatearRuc(ruc) {
    return ruc.replace(/[^0-9]/g, '');
}
function formatearCedula(cedula) {
    const limpia = cedula.replace(/[^0-9]/g, '');
    if (limpia.length !== 10)
        return limpia;
    return `${limpia.substring(0, 4)}-${limpia.substring(4, 8)}-${limpia.substring(8)}`;
}
function detectarTipo(documento) {
    const docLimpio = documento.replace(/[-\s]/g, '');
    if (docLimpio.length === 10) {
        const resultado = validarCedula(docLimpio);
        return { documento: docLimpio, tipo: 'Cédula', valido: resultado.valido };
    }
    else if (docLimpio.length === 13) {
        const resultado = validarRuc(docLimpio);
        return { documento: docLimpio, tipo: resultado.tipo, valido: resultado.valido };
    }
    return { documento: docLimpio, tipo: 'Desconocido', valido: false };
}
// Funciones Indicadores
async function obtenerSbu(that) {
    // SBU 2025: $460 USD (valor oficial)
    return {
        indicador: 'SBU',
        valor: 460,
        moneda: 'USD',
        año: 2025,
        fuente: 'Ministerio del Trabajo',
        nota: 'Salario Básico Unificado',
    };
}
async function obtenerCanastaBasica(that) {
    // Canasta Básica aproximada 2025
    return {
        indicador: 'Canasta Básica Familiar',
        valor: 798.67,
        moneda: 'USD',
        año: 2025,
        fuente: 'INEC',
        nota: 'Canasta básica familiar mensual',
    };
}
async function obtenerTipoCambio(that) {
    var _a, _b, _c;
    // Ecuador está dolarizado desde 2000
    try {
        const response = await that.helpers.httpRequest({
            method: 'GET',
            url: 'https://api.exchangerate-api.com/v4/latest/USD',
            json: true,
        });
        const data = response;
        return {
            indicador: 'Tipo de Cambio',
            usd_eur: ((_a = data.rates) === null || _a === void 0 ? void 0 : _a.EUR) || 0.92,
            usd_cop: ((_b = data.rates) === null || _b === void 0 ? void 0 : _b.COP) || 4200,
            usd_pen: ((_c = data.rates) === null || _c === void 0 ? void 0 : _c.PEN) || 3.75,
            fecha: new Date().toISOString().split('T')[0],
            fuente: 'Exchange Rate API',
            nota: 'Ecuador usa USD como moneda oficial',
        };
    }
    catch {
        return {
            indicador: 'Tipo de Cambio',
            usd_eur: 0.92,
            usd_cop: 4200,
            usd_pen: 3.75,
            fecha: new Date().toISOString().split('T')[0],
            fuente: 'Estimado',
            nota: 'Ecuador usa USD como moneda oficial',
        };
    }
}
function convertirSbuUsd(sbu, valorSbu) {
    return {
        sbu,
        valorSbu,
        usd: Math.round(sbu * valorSbu * 100) / 100,
        fecha: new Date().toISOString().split('T')[0],
    };
}
function convertirUsdSbu(usd, valorSbu) {
    return {
        usd,
        valorSbu,
        sbu: Math.round((usd / valorSbu) * 100) / 100,
        fecha: new Date().toISOString().split('T')[0],
    };
}
// Función para emitir factura
async function emitirFactura(that, provider, apiKey, tipoComprobante, datos) {
    if (provider === 'none') {
        throw new Error('Configura credenciales de Datil o Facturación EC para emitir facturas');
    }
    if (provider === 'datil') {
        const response = await that.helpers.httpRequest({
            method: 'POST',
            url: 'https://api.datil.co/core/v2/invoice',
            headers: {
                'X-Api-Key': apiKey,
                'Content-Type': 'application/json',
            },
            body: {
                secuencial: datos.secuencial,
                fecha_emision: new Date().toISOString(),
                comprador: {
                    identificacion: datos.identificacion,
                    razon_social: datos.razonSocial,
                },
                totales: {
                    total_sin_impuestos: datos.subtotal,
                    importe_total: datos.total,
                },
            },
            json: true,
        });
        return response;
    }
    throw new Error(`Proveedor ${provider} no implementado`);
}
class SriEcuador {
    constructor() {
        this.description = {
            displayName: 'SRI Ecuador',
            name: 'sriEcuador',
            icon: 'file:sri.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["resource"] + ": " + $parameter["operation"]}}',
            description: 'Facturación Electrónica Ecuador - RUC/Cédula, SBU, Canasta Básica',
            defaults: {
                name: 'SRI Ecuador',
            },
            inputs: ['main'],
            outputs: ['main'],
            credentials: [
                {
                    name: 'sriEcuadorApi',
                    required: false,
                },
            ],
            properties: [
                {
                    displayName: 'Recurso',
                    name: 'resource',
                    type: 'options',
                    noDataExpression: true,
                    options: [
                        { name: 'RUC/Cédula', value: 'documento' },
                        { name: 'Indicadores', value: 'indicadores' },
                        { name: 'Emitir Factura', value: 'factura' },
                    ],
                    default: 'documento',
                },
                // Operaciones RUC/Cédula
                {
                    displayName: 'Operación',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['documento'] } },
                    options: [
                        { name: 'Validar RUC', value: 'validar_ruc', description: 'Validar RUC 13 dígitos', action: 'Validar RUC' },
                        { name: 'Validar Cédula', value: 'validar_cedula', description: 'Validar cédula 10 dígitos', action: 'Validar Cedula' },
                        { name: 'Detectar Tipo', value: 'detectar', description: 'Detectar tipo de documento', action: 'Detectar tipo' },
                        { name: 'Formatear', value: 'formatear', description: 'Limpiar documento', action: 'Formatear documento' },
                    ],
                    default: 'validar_ruc',
                },
                {
                    displayName: 'RUC',
                    name: 'ruc',
                    type: 'string',
                    default: '',
                    placeholder: '1712345678001',
                    required: true,
                    displayOptions: { show: { resource: ['documento'], operation: ['validar_ruc'] } },
                },
                {
                    displayName: 'Cédula',
                    name: 'cedula',
                    type: 'string',
                    default: '',
                    placeholder: '1712345678',
                    required: true,
                    displayOptions: { show: { resource: ['documento'], operation: ['validar_cedula'] } },
                },
                {
                    displayName: 'Documento',
                    name: 'documento',
                    type: 'string',
                    default: '',
                    placeholder: 'RUC o Cédula',
                    required: true,
                    displayOptions: { show: { resource: ['documento'], operation: ['detectar', 'formatear'] } },
                },
                // Operaciones Indicadores
                {
                    displayName: 'Operación',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['indicadores'] } },
                    options: [
                        { name: 'SBU', value: 'sbu', description: 'Salario Básico Unificado', action: 'Obtener SBU' },
                        { name: 'Canasta Básica', value: 'canasta', description: 'Canasta básica familiar', action: 'Obtener Canasta Basica' },
                        { name: 'Tipo de Cambio', value: 'tipo_cambio', description: 'USD vs otras monedas', action: 'Obtener tipo cambio' },
                        { name: 'SBU a USD', value: 'sbu_usd', description: 'Convertir SBU a USD', action: 'Convertir SBU a USD' },
                        { name: 'USD a SBU', value: 'usd_sbu', description: 'Convertir USD a SBU', action: 'Convertir USD a SBU' },
                    ],
                    default: 'sbu',
                },
                {
                    displayName: 'Monto SBU',
                    name: 'montoSbu',
                    type: 'number',
                    default: 2,
                    displayOptions: { show: { resource: ['indicadores'], operation: ['sbu_usd'] } },
                },
                {
                    displayName: 'Monto USD',
                    name: 'montoUsd',
                    type: 'number',
                    default: 1000,
                    displayOptions: { show: { resource: ['indicadores'], operation: ['usd_sbu'] } },
                },
                // Operaciones Factura
                {
                    displayName: 'Operación',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['factura'] } },
                    options: [
                        { name: 'Factura', value: 'factura', description: 'Código 01', action: 'Emitir Factura' },
                        { name: 'Nota de Crédito', value: 'nota_credito', description: 'Código 04', action: 'Emitir Nota Credito' },
                        { name: 'Nota de Débito', value: 'nota_debito', description: 'Código 05', action: 'Emitir Nota Debito' },
                        { name: 'Liquidación de Compras', value: 'liquidacion', description: 'Código 03', action: 'Emitir Liquidacion' },
                    ],
                    default: 'factura',
                },
                {
                    displayName: 'RUC/Cédula Cliente',
                    name: 'identificacionCliente',
                    type: 'string',
                    default: '',
                    placeholder: '1712345678001',
                    displayOptions: { show: { resource: ['factura'] } },
                },
                {
                    displayName: 'Razón Social',
                    name: 'razonSocial',
                    type: 'string',
                    default: '',
                    placeholder: 'Empresa S.A.',
                    displayOptions: { show: { resource: ['factura'] } },
                },
                {
                    displayName: 'Subtotal',
                    name: 'subtotal',
                    type: 'number',
                    default: 0,
                    displayOptions: { show: { resource: ['factura'] } },
                },
                {
                    displayName: 'IVA (%)',
                    name: 'tipoIva',
                    type: 'options',
                    options: [
                        { name: '15% - General', value: 15 },
                        { name: '0% - Exento', value: 0 },
                    ],
                    default: 15,
                    displayOptions: { show: { resource: ['factura'] } },
                },
                {
                    displayName: 'Total',
                    name: 'total',
                    type: 'number',
                    default: 0,
                    displayOptions: { show: { resource: ['factura'] } },
                },
            ],
        };
    }
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        const resource = this.getNodeParameter('resource', 0);
        const operation = this.getNodeParameter('operation', 0);
        for (let i = 0; i < items.length; i++) {
            let result = {};
            try {
                // RUC/Cédula
                if (resource === 'documento') {
                    if (operation === 'validar_ruc') {
                        const ruc = this.getNodeParameter('ruc', i);
                        result = validarRuc(ruc);
                    }
                    else if (operation === 'validar_cedula') {
                        const cedula = this.getNodeParameter('cedula', i);
                        result = validarCedula(cedula);
                    }
                    else if (operation === 'detectar') {
                        const documento = this.getNodeParameter('documento', i);
                        result = detectarTipo(documento);
                    }
                    else if (operation === 'formatear') {
                        const documento = this.getNodeParameter('documento', i);
                        result = { documento: formatearRuc(documento) };
                    }
                }
                // Indicadores
                else if (resource === 'indicadores') {
                    if (operation === 'sbu') {
                        result = await obtenerSbu(this);
                    }
                    else if (operation === 'canasta') {
                        result = await obtenerCanastaBasica(this);
                    }
                    else if (operation === 'tipo_cambio') {
                        result = await obtenerTipoCambio(this);
                    }
                    else if (operation === 'sbu_usd') {
                        const montoSbu = this.getNodeParameter('montoSbu', i);
                        const sbu = await obtenerSbu(this);
                        result = convertirSbuUsd(montoSbu, sbu.valor);
                    }
                    else if (operation === 'usd_sbu') {
                        const montoUsd = this.getNodeParameter('montoUsd', i);
                        const sbu = await obtenerSbu(this);
                        result = convertirUsdSbu(montoUsd, sbu.valor);
                    }
                }
                // Factura
                else if (resource === 'factura') {
                    const credentials = await this.getCredentials('sriEcuadorApi').catch(() => null);
                    if (!credentials || credentials.provider === 'none') {
                        throw new Error('Configura credenciales de Datil o Facturación EC para emitir facturas');
                    }
                    const tipoComp = operation === 'factura' ? '01' : operation === 'nota_credito' ? '04' : operation === 'nota_debito' ? '05' : '03';
                    const datos = {
                        identificacion: this.getNodeParameter('identificacionCliente', i),
                        razonSocial: this.getNodeParameter('razonSocial', i),
                        subtotal: this.getNodeParameter('subtotal', i),
                        tipoIva: this.getNodeParameter('tipoIva', i),
                        total: this.getNodeParameter('total', i),
                    };
                    result = await emitirFactura(this, credentials.provider, credentials.datilApiKey, tipoComp, datos);
                }
                returnData.push({ json: result });
            }
            catch (error) {
                if (this.continueOnFail()) {
                    returnData.push({ json: { error: error.message } });
                    continue;
                }
                throw error;
            }
        }
        return [returnData];
    }
}
exports.SriEcuador = SriEcuador;
