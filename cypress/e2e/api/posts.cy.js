describe('API Testing', () =>{
    it('TC-01 - Should retrive a post successfully', () => {
        cy.request({
            method: 'GET',
            url: 'https://jsonplaceholder.typicode.com/posts/1'
        }).then((response) => {

            // Validar status code
            expect(response.status).to.equal(200);

            // Validar la estructura y datos
            expect(response.body.id).to.equal(1);
            expect(response.body.userId).to.equal(1);

            expect(response.body.title).to.be.a('string').and.not.be.empty;
            expect(response.body.body).to.be.a('string').and.not.be.empty;
        });
    });

    it('TC-02 — Should retrieve a user successfully', () =>{
        cy.request({
            method: 'GET',
            url: 'https://jsonplaceholder.typicode.com/users/1'
        }).then((response) =>{
            expect(response.status).to.equal(200);
            expect(response.body.id).to.equal(1);
            expect(response.body.name).to.be.a('string').and.not.be.empty;
            expect(response.body.email).to.be.a('string').and.not.be.empty;
        });
    });

    it('TC-03 — Should create a new post successfully', () =>{
        cy.request({
            method: 'POST',
            url: 'https://jsonplaceholder.typicode.com/posts',
            body: {
                title: 'Learning API Testing',
                body: 'My first POST request with Cypress',
                userId: 1
            }
        }).then((response) => {
            expect(response.status).to.equal(201);
            expect(response.body.id).to.exist;
            expect(response.body.title).to.equal('Learning API Testing');
            expect(response.body.body).to.equal('My first POST request with Cypress');
            expect(response.body.userId).to.equal(1);
        });
    });

    it('TC-04 — Should create a new user successfully', () => {
        cy.request({
            method: 'POST',
            url: 'https://jsonplaceholder.typicode.com/users',
            body:{
                name: 'Ale QA',
                username: 'ale_qa',
                email: 'ale.qa@test.com'
            }
        }).then((response) => {
            expect(response.status).to.equal(201);
            expect(response.body.id).to.exist;
            expect(response.body.name).to.equal('Ale QA');
            expect(response.body.username).to.equal('ale_qa');
            expect(response.body.email).to.equal('ale.qa@test.com');
            expect(response.body.email).to.be.a('string').and.not.be.empty;
        });
    });
    it('TC-05 — Should update a user successfully using PUT', () => {
        cy.request({
            method: 'PUT',
            url: 'https://jsonplaceholder.typicode.com/users/1',
            body: {
                id: 1,
                name: 'Ale Automation',
                username: 'ale_auto',
                email: 'ale.auto@test.com'
            }
        }).then((response) => {
            expect(response.status).to.equal(200);
            expect(response.body.id).to.equal(1);
            expect(response.body.name).to.equal('Ale Automation');
            expect(response.body.username).to.equal('ale_auto');
            expect(response.body.email).to.equal('ale.auto@test.com');
        });
    });

    it('TC-06 — Should update user email successfully using PATCH', () => {
        cy.request({
            method: 'PATCH',
            url: 'https://jsonplaceholder.typicode.com/users/1',
            body: {
                email: 'new.email@test.com'
            }
        }).then((response) =>{
            expect(response.status).to.equal(200);
            expect(response.body.id).to.equal(1);
            expect(response.body.email).to.equal('new.email@test.com');
            expect(response.body.email).to.be.a('string').and.not.be.empty;
        });

    });
    it('TC-07 Should update user phone successfully using PATCH', () => {
        cy.request({
            method: 'PATCH',
            url: 'https://jsonplaceholder.typicode.com/users/2',
            body: {
                phone: '555-123-4567'
            }
        }).then((response) => {
            expect(response.status).to.equal(200);
            expect(response.body.id).to.equal(2);
            expect(response.body.phone).to.equal('555-123-4567');
            expect(response.body.phone).to.be.a('string').and.not.be.empty;
            expect(response.body.name).to.be.a('string').and.not.be.empty;
        });
    });
    it('TC-08 - Should delete a post successfully', () =>{
        cy.request({
            method: 'DELETE',
            url: 'https://jsonplaceholder.typicode.com/posts/1'
        }).then((response) => {
            expect(response.status).to.equal(200);
        })
    });
    it('TC-09 - Should delete a user successfully', () =>{
        cy.request({
            method: 'DELETE',
            url: 'https://jsonplaceholder.typicode.com/users/2'
        }).then((response) => {
            expect(response.status).to.equal(200);
        });
    });
    it('TC-10 — Should return 404 for a non-existent post', () =>{
        cy.request({
            method: 'GET',
            url: 'https://jsonplaceholder.typicode.com/posts/9999',
            failOnStatusCode: false
        }).then((response)=>{
            expect(response.status).to.equal(404);
            expect(response.body).to.be.empty;
        });
    });
    it('TC-11 — Should return 404 for a non-existent user.', () => {
        cy.request({
            method: 'GET',
            url: 'https://jsonplaceholder.typicode.com/users/9999',
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.equal(404);
            expect(response.body).to.be.empty;
        })
    });
    it('TC-12 — Should validate user data types', () => {
        cy.request({
            method: 'GET',
            url: 'https://jsonplaceholder.typicode.com/users/1'
        }).then((response) => {
            expect(response.status).to.equal(200);

            expect(response.body.id).to.be.a('number');
            expect(response.body.name).to.be.a('string');
            expect(response.body.email).to.be.a('string');

            expect(response.body.address).to.be.an('object');
            expect(response.body.address.city).to.be.a('string');
        });
    });
    it('TC-13 - Should validate user data types and structure', () => {
        cy.request({
            method: 'GET', 
            url: 'https://jsonplaceholder.typicode.com/users/2'
        }).then((response) => {
            expect(response.status).to.equal(200);

            expect(response.body).to.be.an('object');
            expect(response.body.id).to.be.a('number');
            expect(response.body.name).to.be.a('string');
            expect(response.body.username).to.be.a('string');
            expect(response.body.email).to.be.a('string').and.not.be.empty;
            expect(response.body.address).to.be.an('object');
            expect(response.body.address.city).to.be.a('string');
            expect(response.body.company).to.be.an('object');
            expect(response.body.company.name).to.be.a('string');
        });
    });
});