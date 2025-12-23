import { Client, LocalAuth } from 'whatsapp-web.js'

const qrcode = require('qrcode-terminal')

export const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  }
})

client.on('qr', (qr) => {
  console.log('📲 Escanea el QR')
  qrcode.generate(qr, { small: true })
})

client.on('ready', () => {
  console.log('✅ WhatsApp conectado')
})
client.on('disconnected', (reason) => {
  console.log('❌ WhatsApp desconectado:', reason)
  process.exit(1) // PM2 o nodemon lo reinicia
})


client.initialize()
