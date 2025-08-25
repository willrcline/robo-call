import { createAppointment, getAppointment } from './appointment.js';

export const lambdaHandler = async (event, context) => {
    const { httpMethod, path } = event;
    
    try {
        if (httpMethod === 'POST' && path === '/appointment/create') {
            return await createAppointment(event);
        } else if (httpMethod === 'GET' && path === '/appointment/get') {
            return await getAppointment(event);
        } else {
            return {
                statusCode: 404,
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                },
                body: JSON.stringify({
                    message: 'Endpoint not found'
                })
            };
        }
    } catch (error) {
        console.error('Error:', error);
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({
                message: 'Internal server error'
            })
        };
    }
};
