# n8n-nodes-sri-ecuador

![SRI Ecuador](https://img.shields.io/badge/SRI-Ecuador-FFD100)
![n8n](https://img.shields.io/badge/n8n-community--node-ff6d5a)
![License](https://img.shields.io/badge/license-MIT-blue)

Nodo n8n para integración con **SRI Ecuador** (Servicio de Rentas Internas).

## 🚀 Funcionalidades

### RUC/Cédula (Identificación)
- ✅ **Validar RUC** - Persona natural/jurídica (13 dígitos)
- ✅ **Validar Cédula** - Persona natural (10 dígitos)
- ✅ **Formatear RUC/Cédula** - Limpia y normaliza
- ✅ **Detectar tipo** - RUC natural, jurídico o público

### Indicadores Económicos
- 💵 **Tipo de Cambio** - Ecuador usa USD (dolarizado)
- 📊 **SBU** - Salario Básico Unificado
- 📊 **Canasta Básica** - Valor mensual
- 🔄 **Convertir SBU ↔ USD**

### Emisión Factura Electrónica (requiere proveedor)
- 📄 **Factura** - Código 01
- 📄 **Nota de Crédito** - Código 04
- 📄 **Nota de Débito** - Código 05
- 📄 **Liquidación de Compras** - Código 03

## 📦 Instalación

### En n8n (recomendado)
1. Ve a **Settings** → **Community Nodes**
2. Clic en **Install**
3. Escribe: `n8n-nodes-sri-ecuador`
4. Clic en **Install**

### Via npm
```bash
npm install n8n-nodes-sri-ecuador
```

## ⚙️ Configuración

### Sin credenciales (funciones locales)
Las siguientes funciones NO requieren credenciales:
- Validar/formatear RUC/Cédula
- SBU y Canasta Básica
- Conversiones

### Con credenciales (emisión facturas)
Para emitir facturas electrónicas necesitas:
- **Datil** - https://datil.co
- **Facturación EC** - https://facturacionec.com

## 📋 Ejemplos de Uso

### Validar RUC
```
Recurso: RUC/Cédula
Operación: Validar RUC
RUC: 1712345678001
```

### Validar Cédula
```
Recurso: RUC/Cédula
Operación: Validar Cédula
Cédula: 1712345678
```

### Obtener SBU
```
Recurso: Indicadores
Operación: SBU
```

## 📊 Tipos de Comprobante

| Código | Tipo | Descripción |
|--------|------|-------------|
| 01 | Factura | Venta de bienes/servicios |
| 03 | Liquidación | Compra a no obligados |
| 04 | Nota Crédito | Anula/modifica factura |
| 05 | Nota Débito | Cargo adicional |

## 🔗 APIs Utilizadas

- **BCE** - Indicadores económicos (pública)
- **SRI** - Validación RUC
- **Datil / Facturación EC** - Emisión facturas (requiere cuenta)

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor abre un issue o pull request.

## 📄 Licencia

MIT © Manuel Reyes Bravo
