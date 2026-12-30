const isProd = process.env.NODE_ENV === 'production';

const production = {
    endpoint: '/api/v1',
};

const development = {
    selfEndpoint: 'http://localhost:3000',
    endpoint: 'http://localhost:5000',

};
const env = isProd ? production : development;
env.isProd = () => isProd;

export default env;
