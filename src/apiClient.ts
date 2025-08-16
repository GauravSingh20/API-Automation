import * as request from 'request-promise';
import { v4 as uuidv4 } from 'uuid';
import * as fs from 'fs';
import * as path from 'path';

interface EnvConfig {
    baseUrl: string;
    authUrl?: string;
    clientId?: string;
    clientSecret?: string;
}

interface ConfigFile {
    dev: EnvConfig;
    stage: EnvConfig;
    prod: EnvConfig;
}

export class ApiClient {
    private config: EnvConfig;
    private httpClient: any;

    constructor(httpClient: any = request) {
        const env = (process.env.APP_ENV || 'dev') as keyof ConfigFile;
        const configPath = path.resolve('./config/services.json');

        if (!fs.existsSync(configPath)) {
            throw new Error(`Config file not found: ${configPath}`);
        }

        const rawConfig = fs.readFileSync(configPath, 'utf8');
        const allConfig: ConfigFile = JSON.parse(rawConfig);

        if (!allConfig[env]) {
            throw new Error(`Config for environment '${env}' not found`);
        }

        this.config = allConfig[env];
        this.httpClient = httpClient;
    }

    async callRestService(
        method: 'GET' | 'POST' | 'PUT' | 'DELETE',
        endpoint: string,
        options: { body?: any; headers?: any } = {},
        correlationId: string = uuidv4()
    ) {
        const requestOptions = {
            uri: `${this.config.baseUrl}${endpoint}`,
            headers: {
                'Content-Type': 'application/json',
                'x-correlation-id': correlationId,
                ...options.headers
            },
            ...(options.body && { body: options.body }),
            json: true
        };

        return this.executeRequest(method, requestOptions);
    }

    async callRestServiceWithoutAuth(
        method: 'GET' | 'POST' | 'PUT' | 'DELETE',
        endpoint: string,
        options: { body?: any; headers?: any } = {},
        correlationId: string = uuidv4()
    ) {
        const requestOptions = {
            uri: `${this.config.baseUrl}${endpoint}`,
            headers: {
                'Content-Type': 'application/json',
                'x-correlation-id': correlationId,
                ...options.headers
            },
            ...(options.body && { body: options.body }),
            json: true
        };

        return this.executeRequest(method, requestOptions);
    }

    private async executeRequest(method: string, requestOptions: any) {
        switch (method) {
            case 'GET':
                return await this.httpClient.get(requestOptions);
            case 'POST':
                return await this.httpClient.post(requestOptions);
            case 'PUT':
                return await this.httpClient.put(requestOptions);
            case 'DELETE':
                return await this.httpClient.delete(requestOptions);
            default:
                throw new Error(`Unsupported HTTP method: ${method}`);
        }
    }
}
