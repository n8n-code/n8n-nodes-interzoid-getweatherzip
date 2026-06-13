import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { weatherByZipCodeDescription } from './resources/weather-by-zip-code';

export class InterzoidGetweatherzip implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Interzoid Getweatherzip',
                name: 'N8nDevInterzoidGetweatherzip',
                icon: { light: 'file:./interzoid-getweatherzip.png', dark: 'file:./interzoid-getweatherzip.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'API delivers US city weather: temperature, wind speed/direction, humidity, visibility.',
                defaults: { name: 'Interzoid Getweatherzip' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevInterzoidGetweatherzipApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Weather By Zip Code",
					"value": "Weather By Zip Code",
					"description": ""
				}
			],
			"default": ""
		},
		...weatherByZipCodeDescription
                ],
        };
}
