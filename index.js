require('dotenv').config();
const { Client, GatewayIntentBits, Collection, Events, ActivityType } = require('discord.js');
const fs = require('fs');
const path = require('path');

// Crear cliente de Discord con los intents necesarios
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildPresences,
    ]
});

// Colección para almacenar comandos
client.commands = new Collection();

// Cargar comandos desde la carpeta commands
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    
    if ('data' in command && 'execute' in command) {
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
    client.user.setPresence({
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
    
    // Buscar canal de bienvenida (puedes personalizar esto)
    const channel = member.guild.channels.cache.find(ch => ch.name === 'bienvenida' || ch.name === 'general');
    if (channel) {
        channel.send(`¡Bienvenido/a ${member} al servidor! 🎉`);
    }
});

// Evento: Miembro abandona el servidor
client.on(Events.GuildMemberRemove, member => {
    console.log(`👋 ${member.user.tag} abandonó ${member.guild.name}`);
});

// Manejo de errores
process.on('unhandledRejection', error => {
    console.error('❌ Error no manejado:', error);
});

// Iniciar sesión del bot
client.login(process.env.DISCORD_TOKEN).catch(err => {
    console.error('❌ Error al iniciar sesión:', err);
    process.exit(1);
});
