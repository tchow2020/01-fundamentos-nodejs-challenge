import fastify from 'fastify'
import { env } from './env'
import { appRoute } from './route'

const app = fastify()

app.register(appRoute)

app.listen({
    port: env.PORT
}).then(() => {
    console.log('Server Running!')
})