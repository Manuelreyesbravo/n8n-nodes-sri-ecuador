import {
	ICredentialType,
	INodeProperties,
	ICredentialTestRequest,
} from 'n8n-workflow';

export class SriEcuadorApi implements ICredentialType {
	name = 'sriEcuadorApi';
	displayName = 'SRI Ecuador / Facturación Electrónica';
	documentationUrl = 'https://datil.co/docs';
	properties: INodeProperties[] = [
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

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.exchangerate-api.com',
			url: '/v4/latest/USD',
			method: 'GET',
		},
	};
}