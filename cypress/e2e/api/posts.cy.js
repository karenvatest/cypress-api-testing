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
});