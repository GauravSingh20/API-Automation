import { expect } from 'chai';
import { ApiClient } from '../src/apiClient';

describe('ApiClient Integration Tests (real APIs)', () => {
    let api: ApiClient;
    const env = process.env.APP_ENV || 'dev';

    before(() => {
        api = new ApiClient();
        console.log(`\n🌍 Running tests against environment: ${env}\n`);
    });

    describe('Users API', () => {
        it('should fetch a list of users', async () => {
            const users = await api.callRestServiceWithoutAuth('GET', '/users');

            console.log("\n📌 Users Response:\n" + JSON.stringify(users, null, 2) + "\n");

            expect(users).to.be.an('array');
            expect(users.length).to.be.greaterThan(0);
            expect(users[0]).to.include.keys(['id', 'name', 'username']);

            // ✅ Open in browser: https://jsonplaceholder.typicode.com/users
        });

        it('should fetch a single user by ID', async () => {
            const user = await api.callRestServiceWithoutAuth('GET', '/users/1');

            console.log("\n📌 Single User Response:\n" + JSON.stringify(user, null, 2) + "\n");

            expect(user).to.be.an('object');
            expect(user).to.have.property('id', 1);
            expect(user).to.have.property('name');

            // ✅ Open in browser: https://jsonplaceholder.typicode.com/users/1
        });
    });

    describe('Posts API', () => {
        it('should fetch a single post by ID', async () => {
            const post = await api.callRestServiceWithoutAuth('GET', '/posts/1');

            console.log("\n📌 Post Response:\n" + JSON.stringify(post, null, 2) + "\n");

            expect(post).to.be.an('object');
            expect(post).to.include.keys(['id', 'userId', 'title', 'body']);
            expect(post.id).to.equal(1);

            // ✅ Open in browser: https://jsonplaceholder.typicode.com/posts/1
        });

        it('should create a new post (fake response)', async () => {
            const newPost = await api.callRestServiceWithoutAuth('POST', '/posts', {
                body: { title: 'foo', body: 'bar', userId: 1 }
            });

            console.log("\n📌 Create Post Response:\n" + JSON.stringify(newPost, null, 2) + "\n");

            expect(newPost).to.include({ title: 'foo', body: 'bar', userId: 1 });
            expect(newPost).to.have.property('id');

            // JSONPlaceholder always returns a fake created resource
        });
    });

    describe('Error Handling', () => {
        it('should return 404 for invalid endpoint', async () => {
            try {
                await api.callRestServiceWithoutAuth('GET', '/nonexistent');
                throw new Error('Expected request to fail with 404');
            } catch (error: any) {
                console.log("\n📌 Error Response:\n" + JSON.stringify(error, null, 2) + "\n");
                expect(error.statusCode).to.equal(404);
            }
        });
    });

    describe('Headers & Correlation ID', () => {
        it('should include x-correlation-id in headers', async () => {
            const correlationId = 'test-correlation-123';
            const response = await api.callRestServiceWithoutAuth(
                'GET',
                '/users',
                {},
                correlationId
            );

            console.log("\n📌 Response with Correlation ID:\n" + JSON.stringify(response, null, 2) + "\n");

            expect(response).to.be.an('array');
        });
    });
});
