import type { INodeProperties } from 'n8n-workflow';

export const weatherByZipCodeDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Weather By Zip Code"
					]
				}
			},
			"options": [
				{
					"name": "Getweatherzipcode",
					"value": "Getweatherzipcode",
					"action": "Gets current weather information for a US zip code",
					"description": "Use a US zip code to retrieve current weather information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/getweatherzipcode"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /getweatherzipcode",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Weather By Zip Code"
					],
					"operation": [
						"Getweatherzipcode"
					]
				}
			}
		},
		{
			"displayName": "License",
			"name": "license",
			"required": true,
			"description": "Your Interzoid license API key. Register at www.interzoid.com/register",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "license",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Weather By Zip Code"
					],
					"operation": [
						"Getweatherzipcode"
					]
				}
			}
		},
		{
			"displayName": "Zip",
			"name": "zip",
			"required": true,
			"description": "Zip code for weather information",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "zip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Weather By Zip Code"
					],
					"operation": [
						"Getweatherzipcode"
					]
				}
			}
		},
];
