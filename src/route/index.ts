import type { FastifyInstance } from "fastify";

export async function appRoute(app: FastifyInstance) {
    app.post('/tasks', async () => {
        return { hello: 'world' }
    })

    app.get('/tasks', async () => {
        return { hello: 'world' }
    })

    app.put('/tasks/:id', async () => {
        return { hello: 'world' }
    })

    app.delete('/tasks/:id', async () => {
        return { hello: 'world' }
    })

    app.patch('/tasks/:id/complete', async () => {
        return { hello: 'world' }
    })
}