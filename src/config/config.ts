import dotenv from 'dotenv';

dotenv.config();

export const config = {
    port: process.env.PORT || 3000,
    baseUrl: process.env.BASE_URL as string,
    apiKey: process.env.API_KEY as string,
    bearerToken: process.env.BEARER_TOKEN as string
};