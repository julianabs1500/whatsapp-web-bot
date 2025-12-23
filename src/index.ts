import { client } from './whatsapp'
import { handleMessage } from './flows'

client.on('message', async (message) => {
  if (message.from.endsWith('@g.us')) return // ignora grupos

  const reply = handleMessage(message.from, message.body)

  await client.sendMessage(message.from, reply)
})
