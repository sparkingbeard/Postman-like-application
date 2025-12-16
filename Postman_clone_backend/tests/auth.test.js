const app = require('../app');
const sequelize = require('../config/db');
const request = require('supertest');

beforeAll(async () => {
    await sequelize.authenticate(); // it ensures databse connection is successfull, if not throws an error.
    await sequelize.sync({ force: true }); // it resets tables in database everytime before tests runs.
});

afterAll(async () => {
    await sequelize.close(); // it closes database connection after all tests run.
});

describe('Auth API tests', () => {
    test('should register an user successfully', async () => {
        const res = await request(app) // create a request object in res which is linked to express (app).
            .post('/api/auth/register')
            .send(
                {
                    "email": "test@gmail.com",
                    "password": "testingpassword"
                }
            );
        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty("user");
        expect(res.body).toHaveProperty("message");
        expect(res.body.user).toHaveProperty("email_id");
        expect(res.body.user).toHaveProperty("user_id");
    });

    test('should login user successfully', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                "email": "test@gmail.com",
                "password": "testingpassword"
            });
            expect(res.statusCode).toBe(200);

            expect(res.body).toHaveProperty('user');
            expect(res.body.user).toHaveProperty('user_id');
            expect(res.body.user).toHaveProperty('email');
            expect(res.body).toHaveProperty('token');
            expect(res.body).toHaveProperty('message');
    });
});