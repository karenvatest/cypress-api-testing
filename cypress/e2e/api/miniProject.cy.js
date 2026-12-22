describe('API Testing - QA Automation Labs | Users', () => {
    const baseUrl = 'https://api.qaautomationlabs.com/v1';

    it('TC-01 - Should retrive users successfully', () => {
        cy.request({
            method: 'GET',
            url: `${baseUrl}/users`
        }).then((response) => {
            expect(response.status).to.equal(200);
            // Validate principal structure
            expect(response.body).to.be.an('object');

            expect(response.body.data).to.be.an('array');
            expect(response.body.data).to.have.length(10);

            // Validate pagination
            expect(response.body.pagination).to.be.an('object');
            expect(response.body.pagination.page).to.equal(1);
            expect(response.body.pagination.pageSize).to.equal(10);
            expect(response.body.pagination.totalItems).to.equal(50);
            expect(response.body.pagination.totalPages).to.equal(5);
            expect(response.body.pagination.hasNext).to.be.true;
            expect(response.body.pagination.hasPrev).to.be.false;

            // Validate metadatos
            expect(response.body.meta).to.be.an('object');
            expect(response.body.meta.requestId).to.be.a('string').and.not.be.empty;
            expect(response.body.meta.apiVersion).to.be.a('string');
            response.body.data.forEach((user) => {
                expect(user.id).to.be.a('number');
                expect(user.firstName).to.be.a('string').and.not.be.empty;
                expect(user.lastName).to.be.a('string').and.not.be.empty;
                expect(user.username).to.be.a('string').and.not.be.empty;
                expect(user.email).to.be.a('string').and.not.be.empty;
                expect(user.role).to.be.a('string').and.not.be.empty;
                expect(user.status).to.be.a('string').and.not.be.empty;
                expect(user.avatar).to.be.a('string').and.not.be.empty;
                expect(user.createdAt).to.be.a('string').and.not.be.empty;
            });
        });
    });
    it('TC-02 - Should get user by ID', () => {
        cy.request({
            method: 'GET',
            url: `${baseUrl}/users/1`
        }).then((response) =>{
            expect(response.status).to.equal(200);
            expect(response.body).to.be.an('object');
            expect(response.body.data.id).to.equal(1);
            expect(response.body.data.firstName).to.be.a('string').and.not.be.empty;
            expect(response.body.data.lastName).to.be.a('string').and.not.be.empty;
            expect(response.body.data.email).to.be.a('string').and.not.be.empty;
            expect(response.body.data.role).to.be.a('string').and.not.be.empty;
            expect(response.body.data.status).to.be.a('string').and.not.be.empty;
        });
    });
    it('TC-03 - Should return 404 when user does not exist', () => {
        cy.request({
            method: 'GET',
            url: `${baseUrl}/users/9999`,
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.equal(404);
            expect(response.body).to.be.an('object');
            expect(response.body.error.message).to.equal('User with id 9999 was not found.');
        });
    });
    it('TC-04 - Should create a user successfully', () => {

        cy.fixture('user').then((userData) => {
            cy.request({
                method: 'POST',
                url: `${baseUrl}/users`,
                body: userData.validUser
            }).then((response) => {
                expect(response.status).to.equal(201);
                expect(response.body).to.be.an('object');
                expect(response.body.data).to.be.an('object');
                expect(response.body.data.id).to.be.a('number').and.greaterThan(0);
                expect(response.body.data.firstName).to.equal(userData.validUser.firstName);
                expect(response.body.data.lastName).to.equal(userData.validUser.lastName);
                expect(response.body.data.username).to.equal(userData.validUser.username);
                expect(response.body.data.email).to.equal(userData.validUser.email);
                expect(response.body.data.role).to.equal(userData.validUser.role);
                expect(response.body.data.status).to.equal(userData.validUser.status);
            });
        });
    });
    it('TC-05 - Should reject user with invalid email', () => {

        cy.fixture('user').then((userData) => {
            cy.request({
                method: 'POST',
                url: `${baseUrl}/users`,
                body: userData.invalidUser,
                failOnStatusCode: false
            }).then((response) => {
                expect(response.body).to.be.an('object');
                expect(response.status).to.equal(400);
            });
        });

    });
    it('TC-06 - Should reject user creation without required firstName', () =>{
        cy.request({
            method: 'POST',
            url: `${baseUrl}/users`,
            body: {
                lastName: 'QA',
                username: 'missing.first',
                email: 'missing.first@test.com',
                role: 'engineer',
                status: 'invited'
            },
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.equal(422);
            expect(response.body.error.code).to.equal('VALIDATION_ERROR');
            expect(response.body.error.details[0].field).to.equal('firstName');
            expect(response.body.error.details[0].message).to.equal('firstName is required');
        });
    });  
    it('TC-07 - Should update an existing user', () => {
        cy.fixture('user').then((userData) => {
            cy.request({
                method: 'PUT',
                url: `${baseUrl}/users/2`,
                body: userData.newUserData
            }).then((response) => {
                expect(response.status).to.equal(200);
                expect(response.body).to.be.an('object');
                expect(response.body.data).to.be.an('object');
                expect(response.body.data.id).to.equal(2);
                expect(response.body.data.firstName).to.equal(userData.newUserData.firstName);
                expect(response.body.data.lastName).to.equal(userData.newUserData.lastName);
                expect(response.body.data.username).to.equal(userData.newUserData.username);
                expect(response.body.data.email).to.equal(userData.newUserData.email);
                expect(response.body.data.role).to.equal(userData.newUserData.role);
                expect(response.body.data.status).to.equal(userData.newUserData.status);
            });
        });
    });
    it('TC-08 - Should return 404 when updating a non-existent user', () => {
        cy.fixture('user').then((userData) => {
            cy.request({
                method: 'PUT',
                url: `${baseUrl}/users/9999`,
                body: userData.newUserData, 
                failOnStatusCode: false
            }).then((response) => {
                expect(response.status).to.equal(404);
                expect(response.body.error.message).to.equal('Cannot update: id 9999 was not found.');
                expect(response.body.error.code).to.equal('NOT_FOUND');
            });
        });
    });
    it('TC-09 - Should partially update an existing user', () => {
        cy.request({
            method: 'GET',
            url: `${baseUrl}/users/2`
        }).then((getResponse) => {
        const originalUser = getResponse.body.data;
        cy.request({
            method: 'PATCH',
            url: `${baseUrl}/users/2`,
            body: {
                lastName: 'QA Patch',
                status: 'active'
            }
        }).then((response) => {
            expect(response.status).to.equal(200);
            expect(response.body).to.be.an('object');
            expect(response.body.data).to.be.an('object');
            expect(response.body.data.id).to.equal(2);
            expect(response.body.data.lastName).to.equal('QA Patch');
            expect(response.body.data.status).to.equal('active');
            expect(response.body.data.firstName).to.equal(originalUser.firstName);
            expect(response.body.data.email).to.equal(originalUser.email);

            });
        });
    });
    it('TC-10 - Should reject PATCH with invalid data', () => {
        cy.request({
            method: 'PATCH',
            url: `${baseUrl}/users/2`,
            body: {
               "email": "correo-invalido" 
            },
            failOnStatusCode: false
        }).then((response) =>{
            expect(response.status).to.equal(422);
        });
    });
    it('TC-11 - Should delete an existing user', () => {
        cy.request({
            method: 'DELETE',
            url: `${baseUrl}/users/2`
        }).then((response) => {
            expect(response.status).to.equal(204);
            expect(response.body).to.be.empty;
        });
    });
    it('TC-12 - Should return 404 when deleting a non-existent user', () => {
        cy.request({
            method: 'DELETE',
            url: `${baseUrl}/users/9999`,
            failOnStatusCode: false
        }).then((response) =>{
            expect(response.body.error.code).to.equal('NOT_FOUND');
            expect(response.status).to.equal(404);
            expect(response.body).to.be.an('object');
            expect(response.body.error.message).to.equal('Cannot delete: id 9999 was not found.');
        });
    });
    it('TC-13 - Should validate API response headers', () => {
        cy.request({
            method: 'GET',
            url: `${baseUrl}/users`
        }).then((response) => {
            expect(response.status).to.equal(200);
            expect(response.headers).to.be.an('object');
            expect(response.headers['content-type']).to.include('application/json');
            expect(response.headers['x-request-id']).to.be.a('string').and.not.be.empty;
        });
    });
    it('TC-14 - Should validate API pagination', () => {
        cy.request({
            method: 'GET',
            url: `${baseUrl}/users?page=2&pageSize=10`
        }).then((response) => {
            expect(response.status).to.equal(200);
            expect(response.body.pagination.page).to.equal(2);
            expect(response.body.pagination.pageSize).to.equal(10);
            expect(response.body.pagination.totalItems).to.equal(50);
            expect(response.body.pagination.totalPages).to.equal(5);
            expect(response.body.pagination.hasNext).to.be.true;
            expect(response.body.pagination.hasPrev).to.be.true;
            expect(response.body.data.length).to.equal(10);
        });
    });
    it('TC-15 - Should validate API response time', () => {
        cy.request({
            method: 'GET',
            url: `${baseUrl}/users`
        }).then((response) => {
            expect(response.status).to.equal(200);

            // Validate response duration
            expect(response.duration).to.be.a('number');
            expect(response.duration).to.be.lessThan(2000);

            // Validate server response time
            expect(response.body.meta.responseTimeMs).to.be.a('number');
            expect(response.body.meta.responseTimeMs).to.be.lessThan(2000);
        });
    });
    it.only('TC-16 - Should retrieve users using a custom command', () => {
        cy.getUsers().then((response) => {
            expect(response.status).to.equal(200);
            expect(response.body.data).to.be.an('array');
            expect(response.body.data).to.have.length(10);
        });
    });

});
