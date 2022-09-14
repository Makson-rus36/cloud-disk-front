const isProd = process.env.NODE_ENV === 'production';

const production = {
    endpoint: '/api/v1',
};

const development = {
    endpoint: 'http://192.168.0.195:5000',

};
const env = isProd ? production : development;
env.isProd = () => isProd;

export default env;
