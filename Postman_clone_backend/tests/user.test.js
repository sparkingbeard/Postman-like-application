const request = require('supertest');
const sequelize = require('../config/db');
const app = require('../app');

beforeAll(async ()=>{
   await sequelize.authenticate();
   await sequelize.sync({force: true});
});

afterAll(async ()=>{
    await sequelize.close();
});

describe('Users api testing', ()=>{
    test('get users test', async ()=>{
       const res = await request(app)
       .get('/api/users');

       expect(res.statusCode).toBe(200);
       expect(res.body).toEqual([]);
       
    });
});
