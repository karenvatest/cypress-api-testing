describe('API Testing - Day 1', () =>{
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
});