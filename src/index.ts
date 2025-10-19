import dotenv from 'dotenv';
import { Client, GatewayIntentBits, Collection, Events, ActivityType } from 'discord.js';
import { readdirSync } from 'fs';
import { join } from 'path';
import { ExtendedClient } from './types/client';
import { Command } from './types/command';

dotenv.config();

// Crear cliente de Discord con los intents necesarios
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildPresences,
    ]
}) as ExtendedClient;

// Colección para almacenar comandos
client.commands = new Collection<string, Command>();

// Cargar comandos desde la carpeta commands
const commandsPath = join(__dirname, 'commands');
const commandFiles = readdirSync(commandsPath).filter(file => file.endsWith('.js') || file.endsWith('.ts'));

for (const file of commandFiles) {
    const filePath = join(commandsPath, file);
    const command: Command = require(filePath).default || require(filePath);
    
    if (command.data && command.execute) {
        client.commands.set(command.data.name, command);
        console.log(`✅ Comando cargado: ${command.data.name}`);
    } else {
        console.log(`⚠️  El comando en ${file} no tiene las propiedades 'data' o 'execute' requeridas.`);
    }
}

// Evento: Bot listo
client.once(Events.ClientReady, (c) => {
    console.log(`\n🤖 ¡Bot conectado como ${c.user.tag}!`);
    console.log(`📊 Servidores: ${c.guilds.cache.size}`);
    console.log(`👥 Usuarios: ${c.guilds.cache.reduce((acc, guild) => acc + guild.memberCount, 0)}`);
    
    // Establecer estado del bot
    c.user.setPresence({
        activities: [{ name: 'tu servidor', type: ActivityType.Watching }],
        status: 'online',
    });
});

// Evento: Interacción creada (comandos slash)
client.on(Events.InteractionCreate, async interaction => {
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);

    if (!command) {
        console.error(`❌ No se encontró el comando ${interaction.commandName}`);
        return;
    }

    try {
        await command.execute(interaction);
        console.log(`✨ ${interaction.user.tag} ejecutó /${interaction.commandName}`);
    } catch (error) {
        console.error(`❌ Error ejecutando ${interaction.commandName}:`, error);
        
        const errorMessage = {
            content: '❌ Hubo un error al ejecutar este comando.',
            ephemeral: true
        };

        if (interaction.replied || interaction.deferred) {
            await interaction.followUp(errorMessage);
        } else {
            await interaction.reply(errorMessage);
        }
    }
});

// Evento: Nuevo miembro se une al servidor
client.on(Events.GuildMemberAdd, member => {
    console.log(`👋 ${member.user.tag} se unió a ${member.guild.name}`);
    
    // Buscar canal de bienvenida
    const channel = member.guild.channels.cache.find(ch => 
        ch.isTextBased() && (ch.name === 'bienvenida' || ch.name === 'general')
    );
    
    if (channel && channel.isTextBased()) {
        channel.send(`¡Bienvenido/a ${member} al servidor! 🎉`);
    }
});

// Evento: Miembro abandona el servidor
client.on(Events.GuildMemberRemove, member => {
    console.log(`👋 ${member.user.tag} abandonó ${member.guild.name}`);
});

// Manejo de errores
process.on('unhandledRejection', (error: Error) => {
    console.error('❌ Error no manejado:', error);
});

// Iniciar sesión del bot
const token = process.env.DISCORD_TOKEN;

if (!token) {
    console.error('❌ Error: No se encontró DISCORD_TOKEN en las variables de entorno');
    process.exit(1);
}

client.login(token).catch(err => {
    console.error('❌ Error al iniciar sesión:', err);
    process.exit(1);
});
