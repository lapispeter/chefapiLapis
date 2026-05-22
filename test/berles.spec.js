import request from 'supertest'
import app from '../app/app.js'

describe('/api/berlesek', () => {
    const restype= 'application/json; charset=utf-8'
    var token = null

    it('post /berlesek ', async () => {
      await request(app)
        .post('/api/berlesek')
        .set('Accept', 'application/json')
        .send({
            name: 'Something'
        })
        .expect('Content-Type', restype)
        .expect(201)

    })
    it('get /berlesek', async () => {
      await request(app)
        .get('/api/berlesek')
        .set('Accept', 'application/json')
        .expect('Content-Type', restype)
        .expect(200)
    })
    it('put /berlesek/:id', async () => {
      await request(app)
        .put('/api/berlesek/1')
        .set('Accept', 'application/json')
        .send({
            name: 'Another'
        })
        .expect('Content-Type', restype)
        .expect(200)
    })
    it('delete /berlesek/:id', async () => {
      await request(app)
        .delete('/api/berlesek/1')
        .set('Accept', 'application/json')
        .expect(200)
    })
})
