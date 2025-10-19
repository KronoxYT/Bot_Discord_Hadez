import { ChatInputCommandInteraction, PermissionFlagsBits, SlashCommandBuilder, TextChannel } from 'discord.js';
import { Command } from '../types/command';

const command: Command = {
    data: new SlashCommandBuilder()
        .setName('clear')
        .setDescription('Elimina una cantidad de mensajes del canal')
        .addIntegerOption(option =>
            option
                .setName('cantidad')
                .setDescription('Número de mensajes a eliminar (1-100)')
                .setRequired(true)
                .setMinValue(1)
                .setMaxValue(100)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
    
    async execute(interaction: ChatInputCommandInteraction) {
        const amount = interaction.options.getInteger('cantidad', true);
        const channel = interaction.channel;
        
        if (!channel || !(channel instanceof TextChannel)) {
            await interaction.reply({ 
                content: '❌ Este comando solo puede ser usado en canales de texto.', 
                ephemeral: true 
            });
            return;
        }
        
        try {
            await interaction.deferReply({ ephemeral: true });
            
            const messages = await channel.bulkDelete(amount, true);
            
            await interaction.editReply(`✅ Se eliminaron ${messages.size} mensajes correctamente.`);
            
            // Eliminar el mensaje de confirmación después de 5 segundos
            setTimeout(async () => {
                try {
                    await interaction.deleteReply();
                } catch (err) {
                    // Ignorar si el mensaje ya fue eliminado
                }
            }, 5000);
            
        } catch (error) {
            console.error('Error al eliminar mensajes:', error);
            await interaction.editReply('❌ Hubo un error al eliminar los mensajes. Asegúrate de que no sean mensajes de más de 14 días.');
        }
    },
};

export default command;
