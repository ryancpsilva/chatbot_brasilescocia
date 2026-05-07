require('dotenv').config()
const qrcode = require('qrcode-terminal')
const { Client } = require('whatsapp-web.js')

const client = new Client()

client.on('qr', qr => {
    qrcode.generate(qr, { small: true })
})

client.on('ready', () => {
    console.log('Tudo certo! Whatsapp conectado')
})

client.initialize()

function saudacao() {
    const hora = new Date().getHours()
    if (hora >= 5 && hora < 12) {
        return "Bom dia"
    }
    if (hora >= 12 && hora < 18) {
        return "Boa tarde"
    }
    return "Boa noite"
}

let agendaDisponivel = process.env.AGENDA?.toLowerCase() === "true"
const atendente = process.env.ATENDENTE
const fluxoUsuarios = new Map()
const pedidosUsuarios = new Map()

//ETAPA INICIAL: PRIMEIRO CONTATO
client.on('message_create', async msg => {
    if (msg.fromMe) return
    if (msg.from === atendente) return
    const estado = fluxoUsuarios.get(msg.from)

    // ETAPA 1: INICIAL
    if (!estado) {
        if (msg.body.match(/(bom dia|boa tarde|boa noite|oi|olá|ola|menu|atendimento)/i)) {
            const saudacaoAtual = saudacao()

            await client.sendMessage(msg.from,
                `${saudacaoAtual}! Tudo bem? \nEste é o canal de atendimento do Brasil-Escócia!${'\u{1F1E7}\u{1F1F7}'} ${'\u{1F3F4}\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}'}`
            )

            // Verifica se a agenda está disponível
            if (agendaDisponivel) {
                await client.sendMessage(msg.from,
                    `Estamos com a agenda disponível! \nPara agilizar nosso atendimento, por favor informe:\n\u{1F4CD} Local (Bairro - Cidade)\n\u{1F389} Tipo de evento\n\u{1F570} Horário`
                )

                fluxoUsuarios.set(msg.from, "aguardando_evento")
            } else {
                await client.sendMessage(msg.from,
                    `No momento nossa agenda está fechada.`
                )
            }
        }
        return
    }

    // ETAPA 2: RECEBER EVENTO
    if (estado === "aguardando_evento") {

        // Função para validar e extrair local, evento e horário
        function validarEvento(mensagem) {
            const linhas = mensagem.split('\n').map(l => l.trim()).filter(l => l)

            let local = null
            let evento = null
            let horario = null

            for (const linha of linhas) {
                const linhaLower = linha.toLowerCase()
                if (linhaLower.includes('local') || linhaLower.includes('bairro') || linhaLower.includes('cidade')) {
                    local = linha
                } else if (linhaLower.includes('evento') || linhaLower.includes('tipo')) {
                    evento = linha
                } else if (linhaLower.includes('horário') || linhaLower.includes('hora')) {
                    horario = linha
                }
            }

            // Se não encontrou por rótulo, tenta extrair da mensagem completa
            if (!local || !evento || !horario) {
                const partes = mensagem.split(/[,\n]/).filter(p => p.trim())
                if (partes.length >= 3) {
                    local = local || partes[0]
                    evento = evento || partes[1]
                    horario = horario || partes[2]
                }
            }

            return { local, evento, horario, valido: !!(local && evento && horario) }
        }

        const eventoValidado = validarEvento(msg.body)

        if (!eventoValidado.valido) {
            await msg.reply(
                `Por favor, informe todos os dados do evento:\n\u{1F4CD} Local (Bairro - Cidade)\n\u{1F389} Tipo de evento\n\u{1F570} Horário`
            )
            return
        }

        const eventoFormatado = `Local: ${eventoValidado.local}\nEvento: ${eventoValidado.evento}\nHorário: ${eventoValidado.horario}`

        await msg.reply(
            `Recebemos seu evento! Confira:\n${eventoFormatado}\n\nDigite CANCELAR para cancelar o atendimento ou confirme para continuar.`
        )

        pedidosUsuarios.set(msg.from, eventoFormatado)
        fluxoUsuarios.set(msg.from, "aguardando_confirmacao")
        return
    }

    // ETAPA 3: CONFIRMAÇÃO
    if (estado === "aguardando_confirmacao") {
        // Verifica se o usuário deseja cancelar
        if (msg.body.match(/cancelar|cancela|não|nao/i)) {
            await msg.reply("Ok! Atendimento cancelado :)")
            fluxoUsuarios.delete(msg.from)
            pedidosUsuarios.delete(msg.from)
            return
        }

        // Envia o evento para o atendente
        const mensagem = `\u{1F4E9} Novo atendimento\u{1F464} \nCliente: ${msg.from.split('@')[0]} \n\u{1F4AC} Informações: \n${pedidosUsuarios.get(msg.from)}`
        await client.sendMessage(atendente, mensagem)

        await msg.reply("Perfeito! Nossa equipe irá retornar em breve.")

        //Limpa o estado do usuário
        fluxoUsuarios.delete(msg.from)
        pedidosUsuarios.delete(msg.from)
    }
})