import { ChatInputCommandInteraction, PermissionFlagsBits, SlashCommandBuilder, TextBasedChannel } from 'discord.js';
import { Command } from '../types/command';

const command: Command = {
    data: new SlashCommandBuilder()
        .setName('say')
        .setDescription('Hace que el bot envíe un mensaje')
        .addStringOption(option =>
            option
                .setName('mensaje')
                .setDescription('Mensaje que el bot enviará')
                .setRequired(true)
        )
        .addChannelOption(option =>
            option
                .setName('canal')
                .setDescription('Canal donde enviar el mensaje (por defecto: canal actual)')
                .setRequired(false)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
    
    async execute(interaction: ChatInputCommandInteraction) {
        const message = interaction.options.getString('mensaje', true);
        const selectedChannel = interaction.options.getChannel('canal');
        const targetChannel = (selectedChannel || interaction.channel) as TextBasedChannel | null;
        
        if (!targetChannel) {
            await interaction.reply({ 
                content: '❌ No se pudo determinar el canal.', 
                ephemeral: true 
            });
            return;
        }
        
        // Verificar que sea un canal de texto válido
        if (!('send' in targetChannel)) {
            await interaction.reply({ 
                content: '❌ El canal especificado no es un canal de texto válido.', 
                ephemeral: true 
            });
            return;
        }
        
        try {
            await targetChannel.send(message);
            await interaction.reply({ 
                content: `✅ Mensaje enviado en ${targetChannel}`, 
                ephemeral: true 
            });
        } catch (error) {
            console.error('Error al enviar mensaje:', error);
            await interaction.reply({ 
                content: '❌ No tengo permisos para enviar mensajes en ese canal.', 
                ephemeral: true 
            });
        }
    },
};

export default command;
